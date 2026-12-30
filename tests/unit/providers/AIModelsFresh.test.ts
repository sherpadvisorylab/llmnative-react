import { afterEach, describe, expect, it, vi } from 'vitest';
import { AI_MODELS_FRESH_MS, getAIModelCatalog } from '../../../src/providers/ai/shared';
import type { AIProviderAdapter, AIProviderCapabilities } from '../../../src/providers/ai';

// CR-177: the models read fresh from the provider when they are needed (a menu opened), the copy otherwise.

const adapter = (read: (fresh: boolean) => AIProviderCapabilities): AIProviderAdapter & { calls: boolean[] } => {
    const calls: boolean[] = [];
    return {
        id: 'p', label: 'P', calls,
        isConfigured: () => true,
        getCapabilities: async (fresh = false) => { calls.push(fresh); return read(fresh); },
        complete: async () => null,
        validateApiKey: async () => ({ valid: true }),
    } as unknown as AIProviderAdapter & { calls: boolean[] };
};
const model = (name: string) => ({ id: `p/${name}`, provider: 'p', model: name, label: name });

afterEach(() => vi.useRealTimers());

describe('the models read fresh when needed (CR-177)', () => {
    it('without fresh the copy; fresh reads again, and not again within the minute', async () => {
        vi.useFakeTimers();
        const provider = adapter((fresh) => ({ models: fresh ? [model('old'), model('new')] : [model('old')] }));
        expect((await getAIModelCatalog({ p: provider })).models.map((item) => item.model)).toEqual(['old']);
        expect((await getAIModelCatalog({ p: provider }, { fresh: true })).models.map((item) => item.model)).toEqual(['new', 'old']);
        vi.advanceTimersByTime(AI_MODELS_FRESH_MS - 1);
        await getAIModelCatalog({ p: provider }, { fresh: true });
        vi.advanceTimersByTime(2);
        await getAIModelCatalog({ p: provider }, { fresh: true });
        // CR-178: within the minute the fresh read of before as it was, the provider not called.
        expect(provider.calls).toEqual([false, true, true]);
    });

    it('forceRefresh as before: always read again', async () => {
        const provider = adapter(() => ({ models: [model('a')] }));
        await getAIModelCatalog({ p: provider }, true);
        await getAIModelCatalog({ p: provider }, true);
        expect(provider.calls).toEqual([true, true]);
    });

    it('a fresh read that fails says it, never the copy', async () => {
        const provider = adapter((fresh) => (fresh ? { models: [], modelsError: { code: 'models-unavailable', detail: '503' } } : { models: [model('old')] }));
        const catalog = await getAIModelCatalog({ p: provider }, { fresh: true });
        expect(catalog.models).toEqual([]);
        expect(catalog.capabilitiesByProvider.p?.modelsError).toEqual({ code: 'models-unavailable', detail: '503' });
        // CR-178: reopened within the minute, still the error, never the copy of before.
        const again = await getAIModelCatalog({ p: provider }, { fresh: true });
        expect(again.models).toEqual([]);
        expect(again.capabilitiesByProvider.p?.modelsError?.code).toBe('models-unavailable');
        expect(provider.calls).toEqual([true]);
    });
});

describe('the models of a provider by their name (CR-178)', () => {
    it('in natural order, by name else by id, in every view of the catalog', async () => {
        const named = (id: string, name?: string) => ({ ...model(id), ...(name ? { name } : {}) });
        const listed = [named('claude-opus-5-6', 'Claude Opus 5.6'), named('claude-fable-5-1', 'Claude Fable 5.1'), named('gpt-x'), named('claude-opus-5-5', 'Claude Opus 5.5'), named('claude-sonnet-5', 'Claude Sonnet 5'), named('claude-opus-10', 'Claude Opus 10'), named('claude-sonnet-5-5', 'Claude Sonnet 5.5')];
        const catalog = await getAIModelCatalog({ p: adapter(() => ({ models: listed })) });
        const order = ['claude-fable-5-1', 'claude-opus-5-5', 'claude-opus-5-6', 'claude-opus-10', 'claude-sonnet-5', 'claude-sonnet-5-5', 'gpt-x'];
        expect(catalog.modelsByProvider.p!.map((item) => item.model)).toEqual(order);
        expect(catalog.capabilitiesByProvider.p!.models.map((item) => item.model)).toEqual(order);
        expect(catalog.models.map((item) => item.model)).toEqual(order);
    });
});
