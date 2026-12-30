import { describe, expect, it, vi } from 'vitest';
import { AI_PROVIDER_DEFINITIONS, AINoModelError, getAIModelCatalog } from '../../../src/providers/ai';
import { RuntimeAIProvider, type AIProviderDefinition } from '../../../src/providers/ai/shared';
import { createCloudflareProviderDefinition } from '../../../src/providers/ai/cloudflare';
import { createVertexProviderDefinition } from '../../../src/providers/ai/vertex';

// CR-176: the models of a provider are read from it, never from a list of the framework in their place.

const definition = (discoverModels: AIProviderDefinition['discoverModels'], extra: Partial<AIProviderDefinition> = {}): AIProviderDefinition => ({
    id: 'openai',
    label: 'Test',
    discoverModels,
    complete: async (_key, request) => ({ type: 'text', text: request.model }),
    cacheKey: `cr176-${Math.random()}`,
    ...extra,
});

describe('the models of the providers, only from the providers (CR-176)', () => {
    it('no built-in provider has a list of models or a model of its own', () => {
        const all = [...AI_PROVIDER_DEFINITIONS, createCloudflareProviderDefinition({ accountId: 'a' }), createVertexProviderDefinition({ projectId: 'my-project-1', location: 'europe-west1' })];
        for (const provider of all) {
            expect(provider.fallbackModels, provider.id).toBeUndefined();
            expect(provider.defaultModel, provider.id).toBeUndefined();
        }
    });

    it('a listing that fails is an error with no models, not cached: the next read tries again', async () => {
        const discover = vi.fn().mockRejectedValueOnce(new Error('401 Unauthorized')).mockResolvedValueOnce(['m1']);
        const provider = new RuntimeAIProvider(definition(discover), 'k');
        expect(await provider.getCapabilities()).toMatchObject({ models: [], modelsError: { code: 'models-unavailable', detail: '401 Unauthorized' } });
        const again = await provider.getCapabilities();
        expect(again.modelsError).toBeUndefined();
        expect(again.models.map((model) => model.model)).toEqual(['m1']);
        expect(discover).toHaveBeenCalledTimes(2);
    });

    it('an empty listing is an error too; the catalog says it by provider', async () => {
        const provider = new RuntimeAIProvider(definition(async () => []), 'k');
        const catalog = await getAIModelCatalog({ openai: provider });
        expect(catalog.models).toEqual([]);
        expect(catalog.capabilitiesByProvider.openai?.modelsError).toEqual({ code: 'models-unavailable', detail: 'empty' });
    });

    it('an answer with no model and none configured by the app is refused; the model of the app is used', async () => {
        const bare = new RuntimeAIProvider(definition(async () => ['m1']), 'k');
        expect(bare.defaultModel).toBeUndefined();
        await expect(bare.complete({ prompt: 'hi' })).rejects.toBeInstanceOf(AINoModelError);
        expect(await bare.complete({ prompt: 'hi', model: 'm1' })).toMatchObject({ text: 'm1' });
        const configured = new RuntimeAIProvider(definition(async () => ['m1'], { defaultModel: 'mine' }), 'k');
        expect(await configured.complete({ prompt: 'hi' })).toMatchObject({ text: 'mine' });
    });
});
