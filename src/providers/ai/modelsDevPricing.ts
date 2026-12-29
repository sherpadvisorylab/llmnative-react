import type { AIModelDescriptor, AIModelPricing } from './AIProvider';
import { buildModelIdentityIndex, canonicalModelName } from './modelIdentity';
import { MODELS_DEV_URL } from './modelsDev';

export { MODELS_DEV_URL };

const CACHE_KEY = 'ai.pricing.modelsdev';
const CACHE_TTL_MS = 1000 * 60 * 60 * 24;

/** Built-in provider id → models.dev provider keys, in lookup order. `openai-compatible` has
 * no entry: its endpoint is arbitrary, so no catalog can know its prices. */
const MODELS_DEV_PROVIDER_KEYS: Record<string, string[]> = {
    openai: ['openai'],
    openrouter: ['openrouter'],
    opencode: ['opencode'],
    'opencode-go': ['opencode-go'],
    deepseek: ['deepseek'],
    gemini: ['google'],
    anthropic: ['anthropic'],
    mistral: ['mistral'],
    // The GLM adapter targets open.bigmodel.cn (zhipuai); `zai` is the international twin.
    glm: ['zhipuai', 'zai'],
    cloudflare: ['cloudflare-workers-ai'],
    groq: ['groq'],
    // Vertex AI (CR-133): its own listing first, then the vendor's.
    vertex: ['google-vertex', 'google-vertex-anthropic', 'google', 'anthropic'],
};

/** Compact cache shape: providerKey → modelId → [input, output]. The raw catalog is ~5 MB,
 * this keeps only the providers above (~700 entries). */
type PricingIndex = Record<string, Record<string, [number, number]>>;

/** CR-175: providerKey → modelId → the name to show, the same for one model on every provider. Only the
 * providers above, like the prices. */
type NameIndex = Record<string, Record<string, string>>;

/** What the browser keeps of models.dev: the prices and the names. */
type ModelsDevIndex = { prices: PricingIndex; names: NameIndex };

type ModelsDevCatalog = Record<string, { name?: string; models?: Record<string, { name?: string; family?: string; cost?: { input?: unknown; output?: unknown } }> }>;

let pending: Promise<ModelsDevIndex> | null = null;

const readCache = (): ModelsDevIndex | null => {
    if (typeof localStorage === 'undefined') return null;
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const cached = JSON.parse(raw) as { fetchedAt?: number; index?: PricingIndex; names?: NameIndex };
        // A copy from before CR-175 has no names: read again.
        if (!cached.fetchedAt || !cached.index || !cached.names || Date.now() - cached.fetchedAt > CACHE_TTL_MS) return null;
        return { prices: cached.index, names: cached.names };
    } catch {
        return null;
    }
};

const writeCache = ({ prices, names }: ModelsDevIndex) => {
    if (typeof localStorage === 'undefined') return;
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), index: prices, names }));
    } catch {
        // Ignore quota/storage failures: pricing still works in-memory for this session.
    }
};

export const buildPricingIndex = (catalog: ModelsDevCatalog): PricingIndex => {
    const wanted = new Set(Object.values(MODELS_DEV_PROVIDER_KEYS).flat());
    const index: PricingIndex = {};
    for (const key of wanted) {
        const models = catalog[key]?.models ?? {};
        const prices: Record<string, [number, number]> = {};
        for (const [modelId, entry] of Object.entries(models)) {
            const input = entry?.cost?.input;
            const output = entry?.cost?.output;
            if (typeof input === 'number' && typeof output === 'number') prices[modelId] = [input, output];
        }
        index[key] = prices;
    }
    return index;
};

/**
 * CR-175: the name of every model of the providers above, as models.dev names the model on any provider
 * (`ModelIdentity.name`: the name of its most stable id, without date, host or variant). `claude-opus-4-5`
 * of OpenCode and `anthropic/claude-opus-4.5` of OpenRouter are both "Claude Opus 4.5".
 */
export const buildModelNameIndex = (catalog: ModelsDevCatalog): NameIndex => {
    const identities = buildModelIdentityIndex(catalog);
    const wanted = new Set(Object.values(MODELS_DEV_PROVIDER_KEYS).flat());
    const index: NameIndex = {};
    for (const key of wanted) {
        const names: Record<string, string> = {};
        for (const [modelId, entry] of Object.entries(catalog[key]?.models ?? {})) {
            const name = identities.models[canonicalModelName(entry?.name?.trim() || modelId)]?.name;
            if (name) names[modelId] = name;
        }
        index[key] = names;
    }
    return index;
};

/** One fetch per session at most (in-flight promise shared by every provider), then the
 * localStorage copy for 24h. A failed fetch resolves to an empty index — every model then
 * shows "price not found" and its id — and is not cached, so the next catalog load retries. */
const loadModelsDevIndex = (): Promise<ModelsDevIndex> => {
    const cached = readCache();
    if (cached) return Promise.resolve(cached);
    if (!pending) {
        pending = fetch(MODELS_DEV_URL)
            .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`HTTP ${response.status}`))))
            .then((catalog: ModelsDevCatalog) => {
                const index = { prices: buildPricingIndex(catalog), names: buildModelNameIndex(catalog) };
                writeCache(index);
                return index;
            })
            .catch((error) => {
                console.warn('models.dev unavailable', error);
                return { prices: {}, names: {} };
            })
            .finally(() => { pending = null; });
    }
    return pending;
};

/** Provider ids often carry a release date models.dev lists only under the undated alias
 * (e.g. `gpt-4o-mini-2024-07-18`); exact match wins, the stripped id is the fallback. */
const candidateIds = (model: string): string[] => {
    const lower = model.toLowerCase();
    const undated = lower.replace(/-(\d{8}|\d{4}-\d{2}-\d{2})$/, '');
    return [...new Set([model, lower, undated])];
};

export const lookupModelsDevPricing = (index: PricingIndex, providerId: string, model: string): AIModelPricing | undefined => {
    for (const key of MODELS_DEV_PROVIDER_KEYS[providerId] ?? []) {
        const prices = index[key];
        if (!prices) continue;
        for (const id of candidateIds(model)) {
            const hit = prices[id];
            if (hit) return { input: hit[0], output: hit[1], currency: 'USD', source: 'models.dev' };
        }
    }
    return undefined;
};

/** Fills `pricing` from models.dev on the models the provider listing left without one.
 * Models are never dropped: a model with no match simply keeps `pricing` undefined. */
export const withModelsDevPricing = async (providerId: string, models: AIModelDescriptor[]): Promise<AIModelDescriptor[]> => {
    if (!MODELS_DEV_PROVIDER_KEYS[providerId] || models.every((m) => m.pricing)) return models;
    const { prices } = await loadModelsDevIndex();
    return models.map((m) => {
        if (m.pricing) return m;
        const pricing = lookupModelsDevPricing(prices, providerId, m.model);
        return pricing ? { ...m, pricing } : m;
    });
};

/**
 * CR-175: the name models.dev gives `model` (an id of the provider, dated or not): first among the
 * models.dev providers of `providerId`, then among all the others kept (a provider models.dev does not
 * list, e.g. Claude Code on a runner, still names `claude-opus-4-5`). Undefined when none knows it.
 */
export const lookupModelsDevName = (names: NameIndex, providerId: string, model: string): string | undefined => {
    const own = MODELS_DEV_PROVIDER_KEYS[providerId] ?? [];
    const keys = [...own, ...Object.keys(names).filter((key) => !own.includes(key))];
    for (const id of candidateIds(model)) {
        for (const key of keys) {
            const name = names[key]?.[id];
            if (name) return name;
        }
    }
    return undefined;
};

/**
 * CR-175: fills `name` on the models without one, from models.dev: the name of `resolvedModel` when the
 * model is an alias (`opus` → `claude-opus-4-5` → "Claude Opus 4.5"), else of `model`. Models are never
 * dropped; one models.dev does not know keeps no name (a picker shows its id).
 */
export const withModelsDevNames = async (providerId: string, models: AIModelDescriptor[]): Promise<AIModelDescriptor[]> => {
    if (models.every((m) => m.name)) return models;
    const { names } = await loadModelsDevIndex();
    return models.map((m) => {
        if (m.name) return m;
        const name = lookupModelsDevName(names, providerId, m.resolvedModel ?? m.model);
        return name ? { ...m, name } : m;
    });
};

/** Test-only: drops the in-flight promise between cases. */
export const resetModelsDevPricingForTests = () => { pending = null; };
