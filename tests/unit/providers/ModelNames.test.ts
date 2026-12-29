/**
 * CR-175: the name of a model is the one models.dev gives it, the same on every provider; a picker shows it
 * with what the provider calls the model. Catalog shapes mirror models.dev (`name` per model).
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
    buildModelNameIndex,
    lookupModelsDevName,
    withModelsDevNames,
    resetModelsDevPricingForTests,
} from '../../../src/providers/ai/modelsDevPricing';
import { describeAIModel, type AIModelDescriptor } from '../../../src/providers/ai/AIProvider';

const CATALOG = {
    anthropic: { models: {
        'claude-opus-4-5': { name: 'Claude Opus 4.5' },
        'claude-opus-4-5-20251101': { name: 'Claude Opus 4.5 (20251101)' },
    } },
    opencode: { models: {
        'claude-opus-4-5': { name: 'Claude Opus 4.5' },
        'deepseek-v4.1-flash': { name: 'DeepSeek V4.1 Flash' },
    } },
    openrouter: { models: {
        'anthropic/claude-opus-4.5': { name: 'Claude Opus 4.5 (latest)' },
        'deepseek/deepseek-v4.1-flash:free': { name: 'DeepSeek V4.1 Flash (free)' },
    } },
    cerebras: { models: { 'llama-3.3-70b': { name: 'Llama 3.3 70B' } } },
};

const descriptor = (provider: string, model: string, extra: Partial<AIModelDescriptor> = {}): AIModelDescriptor => ({
    id: `${provider}/${model}`, provider, model, label: `${provider} / ${model}`, ...extra,
});

describe('models.dev name index (CR-175)', () => {
    const index = buildModelNameIndex(CATALOG);

    it('gives one model the same name on every provider, without date, host or variant', () => {
        expect(lookupModelsDevName(index, 'opencode', 'claude-opus-4-5')).toBe('Claude Opus 4.5');
        expect(lookupModelsDevName(index, 'openrouter', 'anthropic/claude-opus-4.5')).toBe('Claude Opus 4.5');
        expect(lookupModelsDevName(index, 'anthropic', 'claude-opus-4-5-20251101')).toBe('Claude Opus 4.5');
        expect(lookupModelsDevName(index, 'openrouter', 'deepseek/deepseek-v4.1-flash:free')).toBe('DeepSeek V4.1 Flash');
    });

    it('finds a dated id under its undated one', () => {
        expect(lookupModelsDevName(index, 'opencode', 'claude-opus-4-5-20251101')).toBe('Claude Opus 4.5');
    });

    it('looks among the other providers for a provider models.dev does not list (Claude Code on a runner)', () => {
        expect(lookupModelsDevName(index, 'claude-code', 'claude-opus-4-5')).toBe('Claude Opus 4.5');
    });

    it('has no name for a model it does not know, nor for providers it does not keep', () => {
        expect(lookupModelsDevName(index, 'opencode', 'opus')).toBeUndefined();
        expect(index.cerebras).toBeUndefined();
    });
});

describe('withModelsDevNames() (CR-175)', () => {
    beforeEach(() => {
        localStorage.clear();
        resetModelsDevPricingForTests();
    });
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it('names the models, an alias by the id it stands for, and keeps a name already given', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => CATALOG }));

        const result = await withModelsDevNames('opencode', [
            descriptor('opencode', 'deepseek-v4.1-flash'),
            descriptor('opencode', 'unknown-model'),
            descriptor('opencode', 'claude-opus-4-5', { name: 'Given' }),
        ]);
        expect(result.map((m) => m.name)).toEqual(['DeepSeek V4.1 Flash', undefined, 'Given']);

        const [alias] = await withModelsDevNames('claude-code', [descriptor('claude-code', 'opus', { resolvedModel: 'claude-opus-4-5' })]);
        expect(alias).toMatchObject({ model: 'opus', resolvedModel: 'claude-opus-4-5', name: 'Claude Opus 4.5' });
    });

    it('reads models.dev again over a copy from before the names', async () => {
        localStorage.setItem('ai.pricing.modelsdev', JSON.stringify({ fetchedAt: Date.now(), index: {} }));
        const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => CATALOG });
        vi.stubGlobal('fetch', fetchMock);

        const [model] = await withModelsDevNames('opencode', [descriptor('opencode', 'deepseek-v4.1-flash')]);

        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(model.name).toBe('DeepSeek V4.1 Flash');
    });

    it('leaves the models without a name when models.dev is unreachable', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
        vi.spyOn(console, 'warn').mockImplementation(() => {});

        const [model] = await withModelsDevNames('opencode', [descriptor('opencode', 'deepseek-v4.1-flash')]);

        expect(model.name).toBeUndefined();
        expect(model.model).toBe('deepseek-v4.1-flash');
    });
});

describe('describeAIModel() (CR-175)', () => {
    it('shows the name with what the provider calls the model', () => {
        expect(describeAIModel({ model: 'claude-opus-4-5', name: 'Claude Opus 4.5' })).toEqual({ label: 'Claude Opus 4.5', detail: 'claude-opus-4-5' });
        expect(describeAIModel({ model: 'opus', resolvedModel: 'claude-opus-4-5', name: 'Claude Opus 4.5' })).toEqual({ label: 'Claude Opus 4.5', detail: 'opus' });
    });

    it('shows the id without a name, an alias with the id it stands for', () => {
        expect(describeAIModel({ model: 'custom-model' })).toEqual({ label: 'custom-model' });
        expect(describeAIModel({ model: 'opus', resolvedModel: 'claude-opus-4-5' })).toEqual({ label: 'opus', detail: 'claude-opus-4-5' });
    });
});
