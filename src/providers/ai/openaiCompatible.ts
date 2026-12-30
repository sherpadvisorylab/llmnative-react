import { Prompt } from '../../conf/Prompt';
import { fetchJson } from '../../libs/fetch';
import { proxyFetch } from '../proxy/core';
import { PromptUtils } from '../../libs/promptUtils';
import { LLM_LOG_ID_HEADER } from '../proxy/logHeader';
import type { AIProviderDefinition, BuiltInAIProviderId, DiscoveredAIModel } from './shared';
import { parseTextResponse, createBrowserTransportError, extractProviderError, openAIReasoning } from './shared';
import type { AIConversationTurn, AICompleteResult, AIToolDefinition } from './AIProvider';

type OpenAICompatibleDefinitionOptions = {
    id: BuiltInAIProviderId;
    label: string;
    description: string;
    configKey: string;
    requiredConfigKeys?: string[];
    /** CR-176: the model an answer uses when it asks none, only as the app configured it. */
    defaultModel?: string;
    /**
     * CR-176: the models the app configured for an endpoint that does not list them (`openAICompatible.fallbackModels`),
     * used only when its listing cannot be read; never a list of the framework.
     */
    configuredModels?: string[];
    baseUrl: string;
    modelsUrl?: string;
    chatCompletionsUrl?: string;
    dashboardUrl?: string;
    credentialsHint?: string;
    /** Override the default validateApiKey when the models endpoint is public or uses a non-standard error format. */
    validateApiKey?: AIProviderDefinition['validateApiKey'];
    /** Maps one `/models` entry — for providers whose listing also reports prices (OpenRouter). */
    mapModelEntry?: (entry: Record<string, unknown>) => string | DiscoveredAIModel | undefined;
    /** How a reasoning level is sent (CR-122): `reasoning_effort` on the reasoning models of OpenAI, or OpenRouter's `reasoning.effort`. */
    reasoningStyle?: 'openai' | 'openrouter';
    /** `native`: the endpoint takes `response_format: json_schema` (CR-132); absent: the schema goes in the prompt. */
    structuredOutput?: 'native';
    /** How the limit of the answer is sent: `max_completion_tokens` (OpenAI) or `max_tokens` (the default). */
    maxTokensField?: 'max_tokens' | 'max_completion_tokens';
};

/** A name OpenAI takes for a `json_schema` response format. */
const schemaName = (name?: string) => (name ?? 'answer').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 64) || 'answer';

const defaultMapModelEntry = (entry: Record<string, unknown>) => (typeof entry.id === 'string' ? entry.id : undefined);

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '');

/** Esportate per riuso da provider "chat completions"-simili ma non costruiti tramite
 * createOpenAICompatibleProviderDefinition (vedi opencode.ts) — stesso wire format OpenAI,
 * niente da reinventare. */
export function toOpenAITool(tool: AIToolDefinition) {
    return { type: 'function' as const, function: { name: tool.name, description: tool.description, parameters: tool.inputSchema } };
}

function safeParseJsonArgs(raw: unknown): Record<string, unknown> {
    if (typeof raw !== 'string') return {};
    try { return JSON.parse(raw) as Record<string, unknown>; } catch { return {}; }
}

/** Un turno assistant con tool_calls diventa `tool_calls` sul messaggio assistant; un turno
 * tool_result diventa un messaggio `role: 'tool'` per ciascun risultato — stessa forma
 * richiesta dall'API Chat Completions (OpenAI e compatibili) per continuare la conversazione
 * dopo una tool call. */
export function toOpenAIMessages(turn: AIConversationTurn): Array<Record<string, unknown>> {
    if (turn.role === 'user') return [{ role: 'user', content: turn.content }];

    if (turn.role === 'assistant') {
        return [{
            role: 'assistant',
            content: turn.content ?? null,
            ...(turn.toolCalls?.length ? {
                tool_calls: turn.toolCalls.map((c) => ({
                    id: c.id,
                    type: 'function',
                    function: { name: c.name, arguments: JSON.stringify(c.input) },
                })),
            } : {}),
        }];
    }

    return turn.results.map((r) => ({
        role: 'tool',
        tool_call_id: r.toolCallId,
        content: typeof r.output === 'string' ? r.output : JSON.stringify(r.output),
    }));
}

export function parseOpenAIResponse(response: { choices?: Array<{ message?: Record<string, unknown> }>; usage?: Record<string, unknown> } | null): AICompleteResult | null {
    const message = response?.choices?.[0]?.message;
    if (!message) return null;
    const usage = response?.usage
        ? { inputTokens: Number(response.usage.prompt_tokens) || 0, outputTokens: Number(response.usage.completion_tokens) || 0 }
        : undefined;

    const toolCalls = Array.isArray(message.tool_calls) ? message.tool_calls as Array<Record<string, unknown>> : [];
    if (toolCalls.length > 0) {
        const content = typeof message.content === 'string' ? message.content : undefined;
        return {
            type: 'tool_calls',
            toolCalls: toolCalls.map((c) => {
                const fn = (c.function ?? {}) as Record<string, unknown>;
                return { id: String(c.id), name: String(fn.name ?? ''), input: safeParseJsonArgs(fn.arguments) };
            }),
            text: content || undefined,
            ...(usage ? { usage } : {}),
        };
    }

    const text = parseTextResponse(message.content);
    return text ? { type: 'text', text, ...(usage ? { usage } : {}) } : null;
}

export const createOpenAICompatibleProviderDefinition = ({
    id,
    label,
    description,
    configKey,
    requiredConfigKeys,
    defaultModel,
    configuredModels,
    baseUrl,
    modelsUrl,
    chatCompletionsUrl,
    dashboardUrl,
    credentialsHint,
    validateApiKey: validateApiKeyOverride,
    mapModelEntry = defaultMapModelEntry,
    reasoningStyle,
    structuredOutput,
    maxTokensField = 'max_tokens',
}: OpenAICompatibleDefinitionOptions): AIProviderDefinition => {
    const normalizedBaseUrl = trimTrailingSlash(baseUrl);
    const resolvedModelsUrl = modelsUrl || `${normalizedBaseUrl}/models`;
    const resolvedChatUrl = chatCompletionsUrl || `${normalizedBaseUrl}/chat/completions`;

    const defaultValidateApiKey: AIProviderDefinition['validateApiKey'] = async (apiKey) => {
        try {
            const response = await fetchJson(resolvedModelsUrl, {
                headers: { Authorization: `Bearer ${apiKey}` },
            }, proxyFetch);
            if (response === null) return { valid: false, error: 'Nessuna risposta dal server (CORS o proxy non attivo)' };
            // Some providers (e.g. Mistral) return { message: "Unauthorized" } instead of { error: { message } }
            if (typeof response?.message === 'string' && !Array.isArray(response?.data)) {
                return { valid: false, error: response.message };
            }
            return { valid: true };
        } catch (err) {
            return { valid: false, error: extractProviderError(err) };
        }
    };

    return {
        id,
        label,
        description,
        configKey,
        requiredConfigKeys,
        ...(defaultModel ? { defaultModel } : {}),
        dashboardUrl,
        credentialsHint,
        credentialFields: id === 'openai-compatible'
            ? [
                { key: 'apiKey',  label: 'API Key',  type: 'password' },
                { key: 'baseUrl', label: 'Base URL', type: 'text', placeholder: 'https://api.example.com/v1' },
              ]
            : [{ key: 'apiKey', label: 'API Key', type: 'password' }],
        capabilities: { supportsTemperature: true, supportsVision: true, supportsDocuments: true },
        ...(structuredOutput ? { structuredOutput } : {}),
        validateApiKey: validateApiKeyOverride ?? defaultValidateApiKey,
        discoverModels: async (apiKey) => {
            const response = await fetchJson(resolvedModelsUrl, {
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                },
            }, proxyFetch).catch((error: unknown) => {
                if (configuredModels?.length) return null;
                throw error;
            });
            if (!Array.isArray(response?.data) && configuredModels?.length) return configuredModels;
            return Array.isArray(response?.data)
                ? response.data
                    .map((entry: Record<string, unknown>) => mapModelEntry(entry ?? {}))
                    .filter((entry: string | DiscoveredAIModel | undefined): entry is string | DiscoveredAIModel => Boolean(entry))
                : [];
        },
        complete: async (apiKey, request) => {
            const attachments = request.attachments ?? [];
            const userContent = attachments.length > 0
                ? attachments.map((a) => {
                    if (a.mimeType.startsWith('image/')) {
                      return { type: 'image_url' as const, image_url: { url: `data:${a.mimeType};base64,${a.base64}` } };
                    }
                    if (PromptUtils.isTextAttachment(a.mimeType)) {
                      return { type: 'text' as const, text: `[File: ${a.name}]\n${PromptUtils.decodeBase64Text(a.base64)}` };
                    }
                    return { type: 'text' as const, text: `[File attached: ${a.name} (${a.mimeType})]` };
                  }).concat({ type: 'text' as const, text: request.prompt })
                : request.prompt;

            const response = await fetchJson(resolvedChatUrl, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    ...(request.logId ? { [LLM_LOG_ID_HEADER]: request.logId } : {}),
                },
                body: {
                    model: request.model,
                    messages: [
                        ...(request.role ? [{ role: 'system', content: Prompt.parseRole(request.role, request as unknown as import("../../conf/Prompt").PromptVariables) }] : []),
                        ...(request.history ?? []).flatMap(toOpenAIMessages),
                        // Prompt vuoto = nessun testo nuovo dell'utente in questo turno (si
                        // continua solo perché il turno precedente era un tool_result, già
                        // presente in history come messaggi `role: 'tool'`).
                        ...(request.prompt ? [{ role: 'user', content: userContent }] : []),
                    ],
                    ...(request.tools?.length ? { tools: request.tools.map(toOpenAITool) } : {}),
                    ...(typeof request.temperature === 'number' ? { temperature: request.temperature } : {}),
                    // How much it reasons (CR-122), on the models that take it.
                    ...openAIReasoning(request.model, request.reasoning, reasoningStyle),
                    ...(request.maxOutputTokens ? { [maxTokensField]: request.maxOutputTokens } : {}),
                    // The structured answer with the endpoint's own mode (CR-132).
                    ...(request.output && structuredOutput === 'native'
                        ? { response_format: { type: 'json_schema', json_schema: { name: schemaName(request.output.name), schema: request.output.schema, strict: false } } }
                        : {}),
                },
                signal: request.signal,
            }, proxyFetch);

            if (!response) {
                throw createBrowserTransportError(label);
            }

            return parseOpenAIResponse(response);
        },
    };
};
