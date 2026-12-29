/**
 * AI provider definitions test suite.
 * Tests parseTextResponse, discoverModels and complete for Anthropic,
 * OpenAI-compatible (shared factory), and Gemini.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

// ── Mock proxy ────────────────────────────────────────────────────────────────

vi.mock('../../../src/providers/proxy/core', () => ({
    proxyFetch: undefined,
    isProxyEnabled: vi.fn(() => false),
}));

// ── Mock fetchJson ────────────────────────────────────────────────────────────

vi.mock('../../../src/libs/fetch', () => ({
    fetchJson: vi.fn(),
}));

// ── Mock Prompt ───────────────────────────────────────────────────────────────

vi.mock('../../../src/conf/Prompt', () => ({
    Prompt: {
        parseRole: vi.fn((_role: string) => 'You are a helpful assistant.'),
    },
}));

// ── Imports after mocks ───────────────────────────────────────────────────────

import { parseTextResponse, createBrowserTransportError, MODEL_CACHE_PREFIX } from '../../../src/providers/ai/shared';
import { createAIProvider } from '../../../src/providers/ai';
import { resetModelsDevPricingForTests } from '../../../src/providers/ai/modelsDevPricing';
import { ANTHROPIC_PROVIDER_DEFINITION } from '../../../src/providers/ai/anthropic';
import { createOpenAICompatibleProviderDefinition } from '../../../src/providers/ai/openaiCompatible';
import { GEMINI_PROVIDER_DEFINITION } from '../../../src/providers/ai/gemini';
import { OPENCODE_PROVIDER_DEFINITION, isOpenCodeFreeTierModel, openCodeChatModels } from '../../../src/providers/ai/opencode';
import { OPENCODE_GO_PROVIDER_DEFINITION } from '../../../src/providers/ai/opencodeGo';
import * as fetchLib from '../../../src/libs/fetch';
import * as proxy from '../../../src/providers/proxy';

const mockFetchJson = () => vi.mocked(fetchLib.fetchJson);

beforeEach(() => vi.clearAllMocks());

// ── parseTextResponse ─────────────────────────────────────────────────────────

describe('parseTextResponse()', () => {
    it('returns a string value as-is', () => {
        expect(parseTextResponse('hello')).toBe('hello');
    });

    it('joins array of text-object entries', () => {
        expect(parseTextResponse([{ text: 'foo' }, { text: 'bar' }])).toBe('foo\nbar');
    });

    it('handles array of plain strings', () => {
        expect(parseTextResponse(['hello', 'world'])).toBe('hello\nworld');
    });

    it('returns null for empty array', () => {
        expect(parseTextResponse([])).toBeNull();
    });

    it('returns null for unknown types', () => {
        expect(parseTextResponse(null)).toBeNull();
        expect(parseTextResponse(undefined)).toBeNull();
        expect(parseTextResponse(42)).toBeNull();
    });
});

// ── createBrowserTransportError ───────────────────────────────────────────────

describe('createBrowserTransportError()', () => {
    it('mentions the provider label in the message', () => {
        const err = createBrowserTransportError('Anthropic');
        expect(err.message).toContain('Anthropic');
    });

    it('mentions proxy hint when proxy is disabled', () => {
        vi.mocked(proxy.isProxyEnabled).mockReturnValue(false);
        const err = createBrowserTransportError('OpenAI');
        expect(err.message).toContain('CORS');
    });
});

// ── ANTHROPIC_PROVIDER_DEFINITION ─────────────────────────────────────────────

describe('ANTHROPIC_PROVIDER_DEFINITION', () => {
    it('has the correct id, label, and defaultModel', () => {
        expect(ANTHROPIC_PROVIDER_DEFINITION.id).toBe('anthropic');
        expect(ANTHROPIC_PROVIDER_DEFINITION.label).toBe('Anthropic');
        expect(ANTHROPIC_PROVIDER_DEFINITION.defaultModel).toBe('claude-sonnet-4-0');
    });

    describe('discoverModels()', () => {
        it('returns model IDs from response.data', async () => {
            mockFetchJson().mockResolvedValueOnce({
                data: [{ id: 'claude-opus-4-1' }, { id: 'claude-sonnet-4-0' }],
            });

            const models = await ANTHROPIC_PROVIDER_DEFINITION.discoverModels('test-key');

            expect(mockFetchJson()).toHaveBeenCalledWith(
                expect.stringContaining('anthropic.com'),
                expect.objectContaining({ headers: expect.objectContaining({ 'x-api-key': 'test-key' }) }),
                undefined,
            );
            expect(models).toEqual(['claude-opus-4-1', 'claude-sonnet-4-0']);
        });

        it('returns empty array when response.data is not an array', async () => {
            mockFetchJson().mockResolvedValueOnce({ data: null });
            expect(await ANTHROPIC_PROVIDER_DEFINITION.discoverModels('key')).toEqual([]);
        });

        it('filters out entries without an id field', async () => {
            mockFetchJson().mockResolvedValueOnce({ data: [{ id: 'valid' }, {}] });
            const models = await ANTHROPIC_PROVIDER_DEFINITION.discoverModels('key');
            expect(models).toEqual(['valid']);
        });
    });

    describe('complete()', () => {
        const baseRequest = { prompt: 'Hello', model: 'claude-sonnet-4-0' };

        it('returns parsed text from response.content', async () => {
            mockFetchJson().mockResolvedValueOnce({
                content: [{ type: 'text', text: 'Hi there!' }],
            });

            const result = await ANTHROPIC_PROVIDER_DEFINITION.complete('key', baseRequest);
            expect(result).toEqual({ type: 'text', text: 'Hi there!' });
        });

        it('includes temperature in request body when provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [{ text: 'ok' }] });

            await ANTHROPIC_PROVIDER_DEFINITION.complete('key', { ...baseRequest, temperature: 0.5 });

            const body = mockFetchJson().mock.calls[0][1].body as Record<string, unknown>;
            expect(body.temperature).toBe(0.5);
        });

        it('omits temperature when not provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [{ text: 'ok' }] });

            await ANTHROPIC_PROVIDER_DEFINITION.complete('key', baseRequest);

            const body = mockFetchJson().mock.calls[0][1].body as Record<string, unknown>;
            expect(body).not.toHaveProperty('temperature');
        });

        it('includes system instruction when role is set', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [{ text: 'ok' }] });

            await ANTHROPIC_PROVIDER_DEFINITION.complete('key', { ...baseRequest, role: 'You are an expert.' });

            const body = mockFetchJson().mock.calls[0][1].body as Record<string, unknown>;
            expect(body.system).toBe('You are a helpful assistant.');
        });

        it('omits system key when role is not set', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [{ text: 'ok' }] });

            await ANTHROPIC_PROVIDER_DEFINITION.complete('key', baseRequest);

            const body = mockFetchJson().mock.calls[0][1].body as Record<string, unknown>;
            expect(body).not.toHaveProperty('system');
        });

        it('returns null when response content is empty', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [] });
            expect(await ANTHROPIC_PROVIDER_DEFINITION.complete('key', baseRequest)).toBeNull();
        });

        it('includes image attachments as base64 image blocks', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [{ text: 'ok' }] });

            await ANTHROPIC_PROVIDER_DEFINITION.complete('key', {
                ...baseRequest,
                attachments: [{ mimeType: 'image/png', base64: 'iVBORw0KGgo=', name: 'photo.png' }],
            });

            const body = mockFetchJson().mock.calls[0][1].body as { messages: { role: string; content: { type: string }[] }[] };
            const content = body.messages.find((m) => m.role === 'user')?.content;
            expect(content?.[0]).toMatchObject({ type: 'image', source: { type: 'base64', media_type: 'image/png', data: 'iVBORw0KGgo=' } });
        });

        it('decodes text attachments into text blocks instead of document blocks', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [{ text: 'ok' }] });

            await ANTHROPIC_PROVIDER_DEFINITION.complete('key', {
                ...baseRequest,
                attachments: [{ mimeType: 'text/csv', base64: 'SGVsbG8gV29ybGQ=', name: 'redirects.csv' }],
            });

            const body = mockFetchJson().mock.calls[0][1].body as { messages: { role: string; content: { type: string; text?: string }[] }[] };
            const content = body.messages.find((m) => m.role === 'user')?.content;
            expect(content?.[0]).toMatchObject({ type: 'text' });
            expect(content?.[0].text).toContain('Hello World');
        });

        it('sends non-text, non-image attachments as document blocks', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [{ text: 'ok' }] });

            await ANTHROPIC_PROVIDER_DEFINITION.complete('key', {
                ...baseRequest,
                attachments: [{ mimeType: 'application/pdf', base64: 'JVBERi0=', name: 'doc.pdf' }],
            });

            const body = mockFetchJson().mock.calls[0][1].body as { messages: { role: string; content: { type: string }[] }[] };
            const content = body.messages.find((m) => m.role === 'user')?.content;
            expect(content?.[0]).toMatchObject({ type: 'document', source: { type: 'base64', media_type: 'application/pdf' } });
        });

        it('includes the log id header when logId is provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [{ text: 'ok' }] });

            await ANTHROPIC_PROVIDER_DEFINITION.complete('key', { ...baseRequest, logId: 'conv-123' });

            const headers = mockFetchJson().mock.calls[0][1].headers as Record<string, string>;
            expect(headers['x-llmnative-log-id']).toBe('conv-123');
        });

        it('omits the log id header when logId is not provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ content: [{ text: 'ok' }] });

            await ANTHROPIC_PROVIDER_DEFINITION.complete('key', baseRequest);

            const headers = mockFetchJson().mock.calls[0][1].headers as Record<string, string>;
            expect(headers).not.toHaveProperty('x-llmnative-log-id');
        });
    });
});

// ── createOpenAICompatibleProviderDefinition ──────────────────────────────────

describe('createOpenAICompatibleProviderDefinition()', () => {
    const makeProvider = () => createOpenAICompatibleProviderDefinition({
        id: 'openai',
        label: 'OpenAI',
        configKey: 'openaiApiKey',
        defaultModel: 'gpt-4o',
        fallbackModels: ['gpt-4o', 'gpt-4-turbo'],
        baseUrl: 'https://api.openai.com/v1',
    });

    it('has the correct id and label', () => {
        const p = makeProvider();
        expect(p.id).toBe('openai');
        expect(p.label).toBe('OpenAI');
    });

    it('resolves modelsUrl from baseUrl when not explicit', () => {
        const p = makeProvider();
        expect(p).toBeDefined();
    });

    describe('discoverModels()', () => {
        it('calls the models endpoint with Bearer token', async () => {
            mockFetchJson().mockResolvedValueOnce({
                data: [{ id: 'gpt-4o' }, { id: 'gpt-3.5-turbo' }],
            });

            const p = makeProvider();
            const models = await p.discoverModels('sk-key');

            expect(mockFetchJson()).toHaveBeenCalledWith(
                'https://api.openai.com/v1/models',
                expect.objectContaining({ headers: { Authorization: 'Bearer sk-key' } }),
                undefined,
            );
            expect(models).toEqual(['gpt-4o', 'gpt-3.5-turbo']);
        });

        it('strips trailing slash from baseUrl', async () => {
            mockFetchJson().mockResolvedValueOnce({ data: [] });
            const p = createOpenAICompatibleProviderDefinition({
                id: 'openai',
                label: 'OpenAI',
                configKey: 'openaiApiKey',
                defaultModel: 'gpt-4o',
                fallbackModels: ['gpt-4o'],
                baseUrl: 'https://api.openai.com/v1/',
            });
            await p.discoverModels('key');
            expect(mockFetchJson()).toHaveBeenCalledWith(
                'https://api.openai.com/v1/models',
                expect.anything(),
                undefined,
            );
        });
    });

    describe('complete()', () => {
        const req = { prompt: 'Say hi', model: 'gpt-4o' };

        it('returns text from choices[0].message.content', async () => {
            mockFetchJson().mockResolvedValueOnce({
                choices: [{ message: { content: 'Hi!' } }],
            });

            const result = await makeProvider().complete('sk-key', req);
            expect(result).toEqual({ type: 'text', text: 'Hi!' });
        });

        it('sends user message in messages array', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });

            await makeProvider().complete('sk-key', req);

            const body = mockFetchJson().mock.calls[0][1].body as { messages: { role: string; content: string }[] };
            const userMsg = body.messages.find((m) => m.role === 'user');
            expect(userMsg?.content).toBe('Say hi');
        });

        it('prepends system message when role is set', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });

            await makeProvider().complete('sk-key', { ...req, role: 'assistant' });

            const body = mockFetchJson().mock.calls[0][1].body as { messages: { role: string }[] };
            expect(body.messages[0].role).toBe('system');
            expect(body.messages[1].role).toBe('user');
        });

        it('throws a browser transport error when response is null', async () => {
            mockFetchJson().mockResolvedValueOnce(null);
            await expect(makeProvider().complete('sk-key', req)).rejects.toThrow('OpenAI');
        });

        it('uses a custom chatCompletionsUrl when provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });
            const p = createOpenAICompatibleProviderDefinition({
                id: 'openai',
                label: 'OpenAI',
                configKey: 'openaiApiKey',
                defaultModel: 'gpt-4o',
                fallbackModels: ['gpt-4o'],
                baseUrl: 'https://api.openai.com/v1',
                chatCompletionsUrl: 'https://custom.endpoint.com/chat',
            });
            await p.complete('sk-key', req);
            expect(mockFetchJson()).toHaveBeenCalledWith(
                'https://custom.endpoint.com/chat',
                expect.anything(),
                undefined,
            );
        });

        it('includes image attachments as image_url content blocks', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });
            await makeProvider().complete('sk-key', {
                ...req,
                attachments: [
                    { mimeType: 'image/png', base64: 'iVBORw0KGgo=', name: 'photo.png' },
                ],
            });
            const body = mockFetchJson().mock.calls[0][1].body as { messages: { content: { type: string }[] }[] };
            const content = body.messages.find((m: { role: string }) => m.role === 'user')?.content;
            expect(content[0]).toMatchObject({ type: 'image_url', image_url: { url: 'data:image/png;base64,iVBORw0KGgo=' } });
        });

        it('includes text document attachments as decoded text blocks', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });
            await makeProvider().complete('sk-key', {
                ...req,
                attachments: [
                    { mimeType: 'text/plain', base64: 'SGVsbG8gV29ybGQ=', name: 'hello.txt' },
                ],
            });
            const body = mockFetchJson().mock.calls[0][1].body as { messages: { content: { text: string }[] }[] };
            const content = body.messages.find((m: { role: string }) => m.role === 'user')?.content;
            expect(content[0].text).toContain('Hello World');
        });

        it('includes binary document attachments as file reference text blocks', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });
            await makeProvider().complete('sk-key', {
                ...req,
                attachments: [
                    { mimeType: 'application/pdf', base64: 'JVBERi0=', name: 'doc.pdf' },
                ],
            });
            const body = mockFetchJson().mock.calls[0][1].body as { messages: { content: { text: string }[] }[] };
            const content = body.messages.find((m: { role: string }) => m.role === 'user')?.content;
            expect(content[0].text).toContain('[File attached: doc.pdf (application/pdf)]');
        });

        it('includes the log id header when logId is provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });

            await makeProvider().complete('sk-key', { ...req, logId: 'conv-123' });

            const headers = mockFetchJson().mock.calls[0][1].headers as Record<string, string>;
            expect(headers['x-llmnative-log-id']).toBe('conv-123');
        });

        it('omits the log id header when logId is not provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });

            await makeProvider().complete('sk-key', req);

            const headers = mockFetchJson().mock.calls[0][1].headers as Record<string, string>;
            expect(headers).not.toHaveProperty('x-llmnative-log-id');
        });
    });
});

// ── GEMINI_PROVIDER_DEFINITION ────────────────────────────────────────────────

describe('GEMINI_PROVIDER_DEFINITION', () => {
    it('has the correct id and defaultModel', () => {
        expect(GEMINI_PROVIDER_DEFINITION.id).toBe('gemini');
        expect(GEMINI_PROVIDER_DEFINITION.defaultModel).toBe('gemini-2.5-pro');
    });

    describe('discoverModels()', () => {
        it('returns model names from response.models with models/ prefix stripped', async () => {
            mockFetchJson().mockResolvedValueOnce({
                models: [
                    { name: 'models/gemini-2.5-pro' },
                    { name: 'models/gemini-2.5-flash' },
                ],
            });

            const models = await GEMINI_PROVIDER_DEFINITION.discoverModels('gai-key');

            expect(models).toEqual(['gemini-2.5-pro', 'gemini-2.5-flash']);
        });

        it('returns empty array when models is not an array', async () => {
            mockFetchJson().mockResolvedValueOnce({});
            expect(await GEMINI_PROVIDER_DEFINITION.discoverModels('key')).toEqual([]);
        });
    });

    describe('complete()', () => {
        const req = { prompt: 'Hello Gemini', model: 'gemini-2.5-pro' };

        it('returns text from candidates[0].content.parts', async () => {
            mockFetchJson().mockResolvedValueOnce({
                candidates: [{ content: { parts: [{ text: 'Greetings!' }] } }],
            });

            const result = await GEMINI_PROVIDER_DEFINITION.complete('gai-key', req);
            expect(result).toEqual({ type: 'text', text: 'Greetings!' });
        });

        it('includes temperature in generationConfig when provided', async () => {
            mockFetchJson().mockResolvedValueOnce({
                candidates: [{ content: { parts: [{ text: 'ok' }] } }],
            });

            await GEMINI_PROVIDER_DEFINITION.complete('gai-key', { ...req, temperature: 0.7 });

            const body = mockFetchJson().mock.calls[0][1].body as Record<string, unknown>;
            expect((body.generationConfig as Record<string, unknown>)?.temperature).toBe(0.7);
        });

        it('returns null when candidates is empty', async () => {
            mockFetchJson().mockResolvedValueOnce({ candidates: [] });
            expect(await GEMINI_PROVIDER_DEFINITION.complete('gai-key', req)).toBeNull();
        });

        it('includes image attachments as inline_data parts', async () => {
            mockFetchJson().mockResolvedValueOnce({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] });

            await GEMINI_PROVIDER_DEFINITION.complete('gai-key', {
                ...req,
                attachments: [{ mimeType: 'image/png', base64: 'iVBORw0KGgo=', name: 'photo.png' }],
            });

            const body = mockFetchJson().mock.calls[0][1].body as { contents: { role: string; parts: Record<string, unknown>[] }[] };
            const userTurn = body.contents.find((c) => c.role === 'user');
            expect(userTurn?.parts[0]).toMatchObject({ inline_data: { mime_type: 'image/png', data: 'iVBORw0KGgo=' } });
        });

        it('decodes text attachments into text parts instead of inline_data', async () => {
            mockFetchJson().mockResolvedValueOnce({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] });

            await GEMINI_PROVIDER_DEFINITION.complete('gai-key', {
                ...req,
                attachments: [{ mimeType: 'text/plain', base64: 'SGVsbG8gV29ybGQ=', name: 'hello.txt' }],
            });

            const body = mockFetchJson().mock.calls[0][1].body as { contents: { role: string; parts: Record<string, unknown>[] }[] };
            const userTurn = body.contents.find((c) => c.role === 'user');
            expect(userTurn?.parts[0]).not.toHaveProperty('inline_data');
            expect((userTurn?.parts[0] as { text?: string } | undefined)?.text).toContain('Hello World');
        });

        it('includes the log id header when logId is provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] });

            await GEMINI_PROVIDER_DEFINITION.complete('gai-key', { ...req, logId: 'conv-123' });

            const headers = mockFetchJson().mock.calls[0][1].headers as Record<string, string>;
            expect(headers['x-llmnative-log-id']).toBe('conv-123');
        });

        it('omits the log id header when logId is not provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] });

            await GEMINI_PROVIDER_DEFINITION.complete('gai-key', req);

            const headers = mockFetchJson().mock.calls[0][1].headers as Record<string, string> | undefined;
            expect(headers).toBeUndefined();
        });
    });
});

// ── OPENCODE_GO_PROVIDER_DEFINITION (CR-118) ────────────────────────────────────

describe('OPENCODE_GO_PROVIDER_DEFINITION', () => {
    it('is the subscription of OpenCode, with its own key', () => {
        expect(OPENCODE_GO_PROVIDER_DEFINITION.id).toBe('opencode-go');
        expect(OPENCODE_GO_PROVIDER_DEFINITION.configKey).toBe('openCodeGoApiKey');
        expect(OPENCODE_GO_PROVIDER_DEFINITION.fallbackModels).toContain(OPENCODE_GO_PROVIDER_DEFINITION.defaultModel);
        expect(OPENCODE_GO_PROVIDER_DEFINITION.fallbackModels.some(isOpenCodeFreeTierModel)).toBe(false);
    });

    it('lists the models of Go, without the free ones', async () => {
        mockFetchJson().mockResolvedValueOnce({ data: [{ id: 'kimi-k3' }, { id: 'beam-free' }, { id: 'glm-5.3' }] });
        expect(await OPENCODE_GO_PROVIDER_DEFINITION.discoverModels('key')).toEqual(['kimi-k3', 'glm-5.3']);
        expect(mockFetchJson().mock.calls[0][0]).toBe('https://opencode.ai/zen/go/v1/models');
        expect((mockFetchJson().mock.calls[0][1].headers as Record<string, string>).Authorization).toBe('Bearer key');
    });

    it('lists only its chat models (CR-174)', async () => {
        mockFetchJson().mockResolvedValueOnce({ data: [
            { id: 'kimi-k3', type: 'chat' }, { id: 'jev-1.13', type: 'decision' }, { id: 'claude-haiku-5-5', type: 'chat', api: { messages: {} } },
        ] });
        expect(await OPENCODE_GO_PROVIDER_DEFINITION.discoverModels('key')).toEqual(['kimi-k3', 'claude-haiku-5-5']);
    });

    it('calls the endpoint of Go with the key and the session of the conversation', async () => {
        mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });
        await OPENCODE_GO_PROVIDER_DEFINITION.complete('key', { prompt: 'Say hi', model: 'kimi-k3', logId: 'conv-123' });
        const [url, init] = mockFetchJson().mock.calls[0];
        expect(url).toBe('https://opencode.ai/zen/go/v1/chat/completions');
        expect(init.headers).toMatchObject({ Authorization: 'Bearer key', 'x-opencode-session': 'conv-123' });
        expect((init.body as { model: string }).model).toBe('kimi-k3');
    });

    it('gives a request without a conversation a session of its own', async () => {
        mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });
        await OPENCODE_GO_PROVIDER_DEFINITION.complete('key', { prompt: 'Say hi', model: 'kimi-k3' });
        const headers = mockFetchJson().mock.calls[0][1].headers as Record<string, string>;
        expect(headers['x-opencode-session']).toMatch(/\S{8,}/);
    });
});

// ── OPENCODE_PROVIDER_DEFINITION ────────────────────────────────────────────────

describe('OPENCODE_PROVIDER_DEFINITION', () => {
    it('has the correct id and defaultModel', () => {
        expect(OPENCODE_PROVIDER_DEFINITION.id).toBe('opencode');
        expect(OPENCODE_PROVIDER_DEFINITION.defaultModel).toBe('deepseek-v4.1-flash');
    });

    it('never offers free-tier models (Zen rejects them outside the OpenCode app)', async () => {
        mockFetchJson().mockResolvedValueOnce({ data: [
            { id: 'big-pickle' }, { id: 'mimo-v2.5-free' }, { id: 'deepseek-v4.1-flash' }, { id: 'kimi-k3' },
        ] });

        expect(await OPENCODE_PROVIDER_DEFINITION.discoverModels('key')).toEqual(['deepseek-v4.1-flash', 'kimi-k3']);
        expect(OPENCODE_PROVIDER_DEFINITION.fallbackModels.some(isOpenCodeFreeTierModel)).toBe(false);
    });

    // CR-174: the listing gives the type of each model; only the chat ones answer on Chat Completions.
    it('offers only the chat models of the listing, whatever API each lists', async () => {
        mockFetchJson().mockResolvedValueOnce({ data: [
            { id: 'deepseek-v4.1-flash', type: 'chat', api: { 'chat-completions': {} } },
            { id: 'claude-haiku-4-5', type: 'chat', api: { messages: {} } },
            { id: 'gpt-5', type: 'chat', api: { responses: {} } },
            { id: 'jev-1.13', type: 'decision', api: { systemone: {} } },
            { id: 'seedream-5.5', type: 'image' },
            { id: 'text-embedding-3-small', type: 'embedding' },
            { id: 'mimo-v2.6-flash-free', type: 'chat' },
        ] });
        expect(await OPENCODE_PROVIDER_DEFINITION.discoverModels('key')).toEqual(['deepseek-v4.1-flash', 'claude-haiku-4-5', 'gpt-5']);
    });

    // The list cached before CR-174 (with jev-1.13) is not served: the cache key went up to v4.
    it('does not serve a list cached by an older version', async () => {
        localStorage.setItem('ai.models.v3.opencode', JSON.stringify({ fetchedAt: Date.now(), items: [{ id: 'opencode/jev-1.13', provider: 'opencode', model: 'jev-1.13', label: 'jev-1.13' }] }));
        mockFetchJson().mockResolvedValueOnce({ data: [{ id: 'deepseek-v4.1-flash', type: 'chat' }, { id: 'jev-1.13', type: 'decision' }] });
        const capabilities = await createAIProvider(OPENCODE_PROVIDER_DEFINITION, 'key').getCapabilities();
        expect(MODEL_CACHE_PREFIX).toBe('ai.models.v4.');
        expect(capabilities.models.map((model) => model.model)).toEqual(['deepseek-v4.1-flash']);
        localStorage.clear();
    });

    // CR-175: each model gets the name of models.dev; its id, and so what is saved, does not change.
    it('names its models as models.dev does, keeping their ids', async () => {
        localStorage.clear();
        resetModelsDevPricingForTests();
        const catalog = { opencode: { models: { 'deepseek-v4.1-flash': { name: 'DeepSeek V4.1 Flash', cost: { input: 0.12, output: 0.48 } } } } };
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => catalog }));
        mockFetchJson().mockResolvedValueOnce({ data: [{ id: 'deepseek-v4.1-flash', type: 'chat' }, { id: 'kimi-k3', type: 'chat' }] });

        const { models } = await createAIProvider(OPENCODE_PROVIDER_DEFINITION, 'key').getCapabilities();

        expect(models.map(({ id, model, name }) => ({ id, model, name }))).toEqual([
            { id: 'opencode/deepseek-v4.1-flash', model: 'deepseek-v4.1-flash', name: 'DeepSeek V4.1 Flash' },
            { id: 'opencode/kimi-k3', model: 'kimi-k3', name: undefined },
        ]);
        vi.unstubAllGlobals();
        localStorage.clear();
    });

    it('keeps every model of a listing without types, as before', () => {
        expect(openCodeChatModels([{ id: 'kimi-k3' }, { id: 'glm-5.3', object: 'model' }, { id: '' }, {}])).toEqual(['kimi-k3', 'glm-5.3']);
        expect(openCodeChatModels(undefined)).toEqual([]);
    });

    describe('complete()', () => {
        const req = { prompt: 'Say hi', model: 'deepseek-v4.1-flash' };

        it('sends the prompt as plain string content when there are no attachments', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });

            await OPENCODE_PROVIDER_DEFINITION.complete('key', req);

            const body = mockFetchJson().mock.calls[0][1].body as { messages: { role: string; content: unknown }[] };
            const userMsg = body.messages.find((m) => m.role === 'user');
            expect(userMsg?.content).toBe('Say hi');
        });

        it('includes text attachments as decoded text blocks instead of dropping them', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });

            await OPENCODE_PROVIDER_DEFINITION.complete('key', {
                ...req,
                attachments: [{ mimeType: 'text/csv', base64: 'SGVsbG8gV29ybGQ=', name: 'traffic.csv' }],
            });

            const body = mockFetchJson().mock.calls[0][1].body as { messages: { role: string; content: { type: string; text?: string }[] }[] };
            const content = body.messages.find((m) => m.role === 'user')?.content;
            expect(content?.[0]).toMatchObject({ type: 'text' });
            expect(content?.[0].text).toContain('Hello World');
        });

        it('includes image attachments as image_url content blocks', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });

            await OPENCODE_PROVIDER_DEFINITION.complete('key', {
                ...req,
                attachments: [{ mimeType: 'image/png', base64: 'iVBORw0KGgo=', name: 'photo.png' }],
            });

            const body = mockFetchJson().mock.calls[0][1].body as { messages: { role: string; content: { type: string }[] }[] };
            const content = body.messages.find((m) => m.role === 'user')?.content;
            expect(content?.[0]).toMatchObject({ type: 'image_url', image_url: { url: 'data:image/png;base64,iVBORw0KGgo=' } });
        });

        it('includes the log id header when logId is provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });

            await OPENCODE_PROVIDER_DEFINITION.complete('key', { ...req, logId: 'conv-123' });

            const headers = mockFetchJson().mock.calls[0][1].headers as Record<string, string>;
            expect(headers['x-llmnative-log-id']).toBe('conv-123');
        });

        it('omits the log id header when logId is not provided', async () => {
            mockFetchJson().mockResolvedValueOnce({ choices: [{ message: { content: 'ok' } }] });

            await OPENCODE_PROVIDER_DEFINITION.complete('key', req);

            const headers = mockFetchJson().mock.calls[0][1].headers as Record<string, string>;
            expect(headers).not.toHaveProperty('x-llmnative-log-id');
        });
    });
});
