import { Prompt } from '../../conf/Prompt';
import { fetchJson } from '../../libs/fetch';
import { proxyFetch } from '../proxy/core';
import { PromptUtils } from '../../libs/promptUtils';
import { LLM_LOG_ID_HEADER } from '../proxy/logHeader';
import type { AIProviderDefinition } from './shared';
import type { AICompleteRequest, AICompleteResult } from './AIProvider';
import { createBrowserTransportError, openAIReasoning } from './shared';
import { toOpenAITool, toOpenAIMessages, parseOpenAIResponse } from './openaiCompatible';

const OPENCODE_MODELS_URL = 'https://opencode.ai/zen/v1/models';
const OPENCODE_CHAT_URL = 'https://opencode.ai/zen/v1/chat/completions';

const OPENCODE_DEFAULT_MODEL = 'deepseek-v4.1-flash';

/** Ids present in the live `/zen/v1/models` listing on 2026-09-24, free-tier ones excluded. */
const OPENCODE_FALLBACK_MODELS = [
    OPENCODE_DEFAULT_MODEL,
    'deepseek-v4-pro',
    'glm-5.3',
    'glm-5.3-flash',
    'grok-build-0.1',
    'kimi-k3',
    'minimax-m3',
    'qwen3.8-flash',
];

/** Zen's free tier answers every API call with "OpenCode's free tier can only be used from
 * within OpenCode" (verified live 2026-09-24 on all of them), so offering these models in a
 * picker only leads to a failed run. The listing carries no flag for it: free models are the
 * `-free` suffixed ids plus `big-pickle` (0/0 on models.dev). */
const OPENCODE_FREE_TIER_PATTERN = /-free$/;
const OPENCODE_FREE_TIER_IDS = new Set(['big-pickle']);

export const isOpenCodeFreeTierModel = (id: string) =>
    OPENCODE_FREE_TIER_PATTERN.test(id) || OPENCODE_FREE_TIER_IDS.has(id);

type OpenCodeModelEntry = {
    id?: string;
    /** What the model does (`chat`, `decision`, `image`, `video`, `embedding`, `speech`, …); absent in older listings. */
    type?: string;
};

/**
 * The models of a listing of OpenCode (Zen or Go) a chat can use (CR-174): those of `type` `chat`, the free tier left
 * out. Each entry also names the APIs it speaks (`api`, `recommended_api`), but every `chat` model answers on the one
 * Chat Completions endpoint, whatever API it lists (Zen translates: `claude-haiku-4-5`, listed on `messages`, answers
 * there; verified 2026-12-28). The others do not: a `decision` model (`jev-1.13`, System One) answers
 * `400 ModelProtocolUnsupported`, and the image, video, embedding and voice models are no chat. An entry without `type`
 * (an older listing) stays.
 */
export function openCodeChatModels(items: unknown): string[] {
    const entries: OpenCodeModelEntry[] = Array.isArray(items) ? items : [];
    return entries
        .filter((entry) => entry?.type === undefined || entry.type === 'chat')
        .map((entry) => entry?.id)
        .filter((value): value is string => typeof value === 'string' && value.length > 0)
        .filter((id) => !isOpenCodeFreeTierModel(id));
}

export const OPENCODE_PROVIDER_DEFINITION: AIProviderDefinition = {
    id: 'opencode',
    label: 'OpenCode',
    description: 'OpenCode Zen — a curated set of coding-focused models.',
    configKey: 'openCodeApiKey',
    defaultModel: OPENCODE_DEFAULT_MODEL,
    fallbackModels: OPENCODE_FALLBACK_MODELS,
    dashboardUrl: 'https://opencode.ai',
    credentialsHint: 'OpenCode Zen dashboard → API Keys → Create Key.',
    credentialFields: [{ key: 'apiKey', label: 'API Key', type: 'password' }],
    capabilities: { supportsTemperature: true, supportsVision: true, supportsDocuments: true },
    discoverModels: async (apiKey) => {
        const response = await fetchJson(OPENCODE_MODELS_URL, {
            headers: {
                Authorization: `Bearer ${apiKey}`,
            },
        }, proxyFetch);

        const items = Array.isArray(response?.data)
            ? response.data
            : Array.isArray(response?.models)
                ? response.models
                : Array.isArray(response)
                    ? response
                    : [];

        // The listing gives the type of each model: only the chat ones answer on OPENCODE_CHAT_URL (CR-174).
        return openCodeChatModels(items);
    },
    complete: (apiKey, request) => completeOpenCode(OPENCODE_CHAT_URL, 'OpenCode', apiKey, request),
};

/**
 * A completion through an endpoint of OpenCode (Zen, Go): the OpenAI Chat Completions wire format, with
 * the attachments as openaiCompatible.ts sends them. `extraHeaders`: what an endpoint asks besides the key.
 */
export async function completeOpenCode(chatUrl: string, label: string, apiKey: string, request: AICompleteRequest, extraHeaders: Record<string, string> = {}): Promise<AICompleteResult | null> {
        // Stesso wire format OpenAI Chat Completions dell'endpoint Zen (vedi
        // isChatCompletionsModel sopra) — stesso trattamento allegati di openaiCompatible.ts,
        // mai duplicato a mano: prima di questa correzione request.attachments veniva
        // silenziosamente ignorato, il file allegato non arrivava mai al modello.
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

        const response = await fetchJson(chatUrl, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                ...(request.logId ? { [LLM_LOG_ID_HEADER]: request.logId } : {}),
                ...extraHeaders,
            },
            body: {
                model: request.model,
                messages: [
                    ...(request.role ? [{ role: 'system', content: Prompt.parseRole(request.role, request as unknown as import("../../conf/Prompt").PromptVariables) }] : []),
                    ...(request.history ?? []).flatMap(toOpenAIMessages),
                    ...(request.prompt ? [{ role: 'user', content: userContent }] : []),
                ],
                ...(request.tools?.length ? { tools: request.tools.map(toOpenAITool) } : {}),
                ...(typeof request.temperature === 'number' ? { temperature: request.temperature } : {}),
                // How much it reasons (CR-122), on the reasoning models of OpenAI.
                ...openAIReasoning(request.model, request.reasoning),
            },
            signal: request.signal,
        }, proxyFetch);

        if (!response) {
            throw createBrowserTransportError(label);
        }

        return parseOpenAIResponse(response);
}

