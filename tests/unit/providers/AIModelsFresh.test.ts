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
        expect((await getAIModelCatalog({ p: provider }, { fresh: true })).models.map((item) => item.model)).toEqual(['old', 'new']);
        vi.advanceTimersByTime(AI_MODELS_FRESH_MS - 1);
        await getAIModelCatalog({ p: provider }, { fresh: true });
        vi.advanceTimersByTime(2);
        await getAIModelCatalog({ p: provider }, { fresh: true });
        expect(provider.calls).toEqual([false, true, false, true]);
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
    });
});
