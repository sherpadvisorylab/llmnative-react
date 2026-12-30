---
title: AIProvider
group: Service providers
order: 60
path: /providers/ai
description: Use the active AI service through one stable orchestration layer, regardless of the underlying model vendor.
---

# AIProvider

`AIProvider` is the fifth framework service slot. It powers AI-first components such as `Prompt`, `WorkflowAI` and any custom workflow that calls `AI.fetch(...)`.

The goal is the same as for `data`, `storage`, `auth` and `email`: keep the external interface stable while allowing the underlying provider and model to change.

## Supported AI services

| Driver | Backend | Best for |
|---|---|---|
| `openai` | OpenAI API | GPT models and broad ecosystem compatibility |
| `openrouter` | OpenRouter API | Aggregated vendor routing through one OpenAI-style endpoint |
| `opencode` | OpenCode Zen API | OpenCode-hosted coding models exposed through chat completions, pay as you go |
| `opencode-go` | OpenCode Go API | The OpenCode Go subscription (fixed monthly price, limits in dollars per model): the same chat completions under `/zen/go`, its own key (`openCodeGoApiKey`), a session id per conversation (`x-opencode-session`, from `logId`) |
| `openai-compatible` | Your OpenAI-style endpoint | proxies, gateways, local servers, private routers |
| `deepseek` | DeepSeek API | DeepSeek chat/reasoning models |
| `gemini` | Google Gemini API | Gemini-native projects and Google ecosystem |
| `anthropic` | Anthropic API | Claude models |
| `mistral` | Mistral API | Mistral-hosted text models |
| `glm` | ZhipuAI API | GLM chat models |
| `cloudflare` | Cloudflare Workers AI | Open-weight models (Llama, GPT-OSS, Qwen, Gemma…) with a free daily allowance |
| `groq` | Groq API | Very fast inference on open-weight models (GPT-OSS, Qwen…), with a free tier |
| `vertex` | Vertex AI (Google Cloud) | Gemini and Claude paid on a Google Cloud project, in the location you pick (`eu` keeps the data in the EU) |
| custom | Your adapter | internal gateways, proxy routers, vendor aggregators |

For complete configuration, see [AppProvidersConfig](/docs/app-configuration#appprovidersconfig) and [AIConfig](/docs/app-configuration#aiconfig--centralized-api-keys-for-the-ai-service).

## Core idea: one external model reference

At the component boundary, the canonical model identifier is:

```ts
provider/model
```

Examples:

- `openai/gpt-5`
- `openai/gpt-5-mini`
- `openrouter/openai/gpt-4`
- `opencode/kimi-k3`
- `deepseek/deepseek-chat`
- `gemini/gemini-2.5-pro`
- `anthropic/claude-opus-4.1`
- `mistral/mistral-large-latest`
- `glm/glm-4-plus`
- `cloudflare/@cf/meta/llama-3.3-70b-instruct-fp8-fast`

This avoids ambiguity and keeps stored prompt settings deterministic even when multiple providers are configured at the same time.

For routers such as OpenRouter, only the first slash is treated as the framework separator. So `openrouter/openai/gpt-4` means:

- provider: `openrouter`
- model id sent upstream: `openai/gpt-4`

## How the orchestrator works

The AI service has two layers:

1. **Central config + registry**
   - `<App aiConfig={...} providers={{ services: { ai: 'openai' } }}>`
   - enables only providers that actually have an API key configured
2. **Runtime orchestration**
   - resolves the active provider
   - parses `provider/model`
   - queries provider capabilities and available models
   - caches model discovery in `localStorage`
   - sends the completion request through the selected adapter

So the end-user API stays stable even if the provider changes.

```tsx
const summary = await AI.fetch(
  'Summarize this record',
  { model: 'openai/gpt-5', temperature: 0.4 },
  { title: 'Quarterly report' }
);
```

How much the model reasons (CR-122) goes on the request too, on the models that take it (Claude 4.6 and
later, the reasoning models of OpenAI, any model through OpenRouter); elsewhere nothing is sent:

```tsx
await provider.complete({ prompt: 'Review this plan', model: 'claude-opus-5-5', reasoning: 'high' });
```

If later you switch to:

```tsx
services: { ai: 'gemini' }
```

the components do not change. Only the provider selection does.

## Configuration state

Built-in AI providers expose configuration state like the other service providers.

- `openai` checks `ai.openaiApiKey`
- `openrouter` checks `ai.openRouterApiKey`
- `opencode` checks `ai.openCodeApiKey`
- `openai-compatible` checks `ai.openAICompatible.apiKey` and `ai.openAICompatible.baseUrl`
- `deepseek` checks `ai.deepSeekApiKey`
- `gemini` checks `ai.geminiApiKey`
- `anthropic` checks `ai.anthropicApiKey`
- `mistral` checks `ai.mistralApiKey`
- `glm` checks `ai.glmApiKey`
- `cloudflare` checks `ai.cloudflare.apiToken` and `ai.cloudflare.accountId`
- `groq` checks `ai.groqApiKey`

That lets UI stay visible but disabled when a provider is not configured.

```ts
const ai = useAIProvider();
const state = ai?.getConfigurationState?.();

console.log(state?.configured, state?.missingKeys);
```

## Dynamic model discovery

Built-in AI providers do not rely only on a hardcoded model list.

At runtime the orchestrator:

- enables only providers with a configured API key;
- calls the provider model-list endpoint when available;
- normalizes the result into `{ id, provider, model, label, pricing? }`;
- attaches token prices (see [Model pricing](#model-pricing));
- caches it in `localStorage` for 24 hours (`ai.models.v4.<provider>`; the version goes up whenever what discovery returns changes, so an older list is not served);
- falls back to a minimal static list if discovery fails.

This is what powers the `Prompt` model selector.

All built-in providers now follow this pattern:

- `openai`, `openrouter`, `deepseek`, `mistral`, `openai-compatible` -> `GET /models`
- `gemini` -> `GET /v1beta/models`
- `anthropic` -> `GET /v1/models`
- `opencode` -> `GET /zen/v1/models`, only the chat models (`type: "chat"`, CR-174) and without free-tier models (`*-free`, `big-pickle`): Zen rejects them outside the OpenCode app
- `cloudflare` -> `GET /accounts/{accountId}/ai/models/search?task=Text Generation` (Workers AI has no OpenAI-style `/models`), without experimental, Workers Paid-only and safety-classifier models
- `groq` -> `GET /openai/v1/models`, active chat models only (no whisper, TTS or guard/safeguard classifiers)

## Model pricing

Every model descriptor can carry `pricing: { input, output, currency: 'USD', source }`,
in USD per **1M tokens**:

- `source: 'provider'`: the provider listing reports prices itself, as OpenRouter
  (`/models` → `pricing.prompt`/`pricing.completion`, converted from per-token) and
  Cloudflare (`price` property of the catalog) do;
- `source: 'models.dev'`: for every other model, the public
  [models.dev](https://models.dev) catalog (`https://models.dev/api.json`, CORS-open),
  fetched once, reduced to the built-in providers and cached in `localStorage` for 24h
  (`ai.pricing.modelsdev`). Ids are matched exactly, then without a trailing release date.

A model whose price is found nowhere keeps `pricing` undefined and is **still listed**.
`openai-compatible` never gets a price (its endpoint is arbitrary). OpenRouter routers
with a variable price (`-1`, e.g. `openrouter/auto`) count as not found.
`isFreeAIModel(model)` is true when both prices are 0.

### Models only from the provider (CR-176)

The models of a provider are the ones it lists (`discoverModels`), never a list of the framework in their place: no
built-in provider has `fallbackModels` or a `defaultModel`. When the listing cannot be read (an error, no answer, an
empty list) `getCapabilities()` gives `models: []` and `modelsError: { code: 'models-unavailable', detail }`; nothing is
cached, so the next read tries again. The model menu of `Prompt` shows it as a row of that provider's group,
"Models not read from the provider", with an error badge (`ChatbotModelOption.unavailable`: muted, never picked).

`complete()` uses the model asked, else the `defaultModel` the app configured (`cloudflare.defaultModel`,
`vertex.defaultModel`, `openAICompatible.defaultModel`); with neither it throws `AINoModelError` (`code: 'no-model'`).
`openAICompatible.fallbackModels` stays as the app's own list for an endpoint that does not list its models: it is
used only when that listing cannot be read. `AIProviderDefinition.fallbackModels` is deprecated and ignored.

### Fresh when needed (CR-177)

The lists are kept in the browser (`ai.models.v4.<provider>`, 24h) and read from there when a page opens. When the
person opens the model menu of `Prompt` / `Chatbot` (`Chatbot.onModelMenuOpen`), every provider is read again and the
copy updated: the menu shows the copy at once and the fresh list as soon as it comes; a fresh read that fails shows the
error row of the provider (CR-176), never the copy. A provider read fresh in the last minute (`AI_MODELS_FRESH_MS`) is
not read again. An app with its own menu asks the same with `getAIModelCatalog(registry, { fresh: true })`
(`getAIModelCatalog(registry, true)` still reads everything again, with no minute). Within that minute the fresh read
of before comes back as it was, its error too, never the copy (CR-178).

### Order of the models (CR-178)

`getAIModelCatalog` gives the models of each provider by their name (models.dev `name`, else the id), in natural order:
the versions of a family stay next to each other (Claude Opus 5.5, Claude Opus 5.6, Claude Opus 10), whatever order
the provider lists them in. The same order in `models`, `modelsByProvider` and `capabilitiesByProvider`.

### Model names (CR-175)

Every model gets `name`, the name models.dev gives it: the same on every provider, without release date, host or
variant (`claude-opus-4-5` of OpenCode, `anthropic/claude-opus-4.5` of OpenRouter and `claude-opus-4-5-20251101` of
Anthropic are all "Claude Opus 4.5"). It comes from the same models.dev copy as the prices, which keeps the names of
the built-in providers too. A model models.dev does not know has no `name`.

`resolvedModel` says which id an alias stands for (Claude Code on a runner: `opus` → `claude-opus-4-5`); `name` is
then the one of that id. `withModelsDevNames(providerId, models)` fills `name` on descriptors an app builds itself: a
provider models.dev does not list is looked up among the others.

`describeAIModel(model)` gives what a picker shows: `{ label: name, detail: model }` (`detail` is the alias for an
alias), `{ label: model }` without a name. `ChatbotModelOption.detail` is shown small next to the label and is
searched too; the `Prompt` picker fills it. The value of an option stays `provider/model`: what is saved does not
change.

Custom definitions can return prices from `discoverModels` as
`{ model, pricing }` entries (type `DiscoveredAIModel`) next to plain ids.

The model picker of `Prompt` and `Chatbot` shows `$input / $output` on each row, tints
free models' rows and flags models without a price as "Price not found". A consumer
passing its own `models` to `Chatbot` sets `ChatbotModelOption.pricing`: an
`AIModelPricing`, `null` (looked up, not found) or omitted (no indication at all).

The picker groups models by provider: `Prompt` sets `ChatbotModelOption.group` to the
descriptor's `providerLabel` and shows only the model name on the row. Each group gets a
header that stays sticky at the top of the menu while its models scroll. A consumer passing
its own `models` opts in by setting `group`; without it the list stays flat.

## Public unified catalog

If multiple AI providers are configured, use the public catalog helper to get one merged model list plus provider-grouped breakdown.

```ts
import { createAIProviderRegistry, getAIModelCatalog } from '@llmnative/react';

const registry = createAIProviderRegistry(aiConfig);
const catalog = await getAIModelCatalog(registry);

console.log(catalog.models);
console.log(catalog.modelsByProvider);
console.log(catalog.capabilitiesByProvider);
```

`catalog.models` is the unified list.

Each item already carries its provider:

```ts
{
  id: 'openrouter/openai/gpt-4',
  provider: 'openrouter',
  model: 'openai/gpt-4',
  label: 'OpenRouter / openai/gpt-4',
  pricing: { input: 30, output: 60, currency: 'USD', source: 'provider' }
}
```

## Use AI in Prompt

`Prompt` reads model options and capabilities from the active AI provider registry.

```tsx
import { Prompt, PromptMode } from '@llmnative/react';

<Prompt
  name="summary"
  label="Summary"
  mode={PromptMode.RUN}
  defaultValue={{
    enabled: true,
    value: 'Write a concise launch summary for {projectName}.',
    model: 'openai/gpt-5',
    temperature: 0.4,
  }}
/>
```

The component does not need to know how OpenAI, Gemini or Anthropic build their HTTP payloads. That stays inside the provider adapter.

## Built-in provider structure

Built-in AI adapters now live one file per provider inside `src/providers/ai/`:

- `openai.ts`
- `openrouter.ts`
- `opencode.ts`
- `openaiCompatible.ts`
- `deepseek.ts`
- `gemini.ts`
- `anthropic.ts`
- `mistral.ts`
- `cloudflare.ts`
- `shared.ts` for the common runtime adapter/cache helpers
- `index.ts` to assemble the built-in registry

This keeps the public API unchanged while making the provider layer easier to extend and audit.

`openrouter` is implemented as a dedicated preset on top of the shared `openaiCompatible.ts` base adapter. `opencode` uses the official Zen model catalog and keeps only its chat models (`type: "chat"`, CR-174): every one of them answers on the chat-completions endpoint, whatever API the listing gives it (Zen translates), while the `decision` models (System One, e.g. `jev-1.13`) answer `ModelProtocolUnsupported` and the image, video, embedding and voice models are no chat. An entry without `type` (an older listing) stays. It also drops the free-tier models, which Zen answers with "OpenCode's free tier can only be used from within OpenCode".

## Cloudflare Workers AI

`cloudflare` talks to the Workers AI OpenAI-compatible endpoint
(`https://api.cloudflare.com/client/v4/accounts/{accountId}/ai/v1`). It needs two credentials,
because the account id is part of every URL:

```tsx
<App
  aiConfig={{
    cloudflare: {
      apiToken: import.meta.env.VITE_CLOUDFLARE_API_TOKEN,   // token with Workers AI Read
      accountId: import.meta.env.VITE_CLOUDFLARE_ACCOUNT_ID,
    },
  }}
  providers={{ services: { ai: 'cloudflare', proxy: 'viteDevProxy' } }}
/>
```

- Chat, system role, temperature, tool calling (multi-turn) and vision (`image_url` on vision
  models such as `@cf/meta/llama-4-scout-17b-16e-instruct`) work like the other providers.
- Free plan: 10,000 Neurons/day shared across models. Models flagged `require_workers_paid`
  (e.g. Kimi, GLM 5.x, DeepSeek V4) fail with a 403 on the Free plan, so discovery hides them
  unless `includePaidModels: true`.
- `validateApiKey()` checks token, account id and the Workers AI permission in one catalog call.
- The API rejects browser CORS preflight: enable the proxy in browser apps.
- `CLOUDFLARE_PROVIDER_DESCRIPTOR` (also in `AI_PROVIDER_DESCRIPTORS`) describes the two
  credential fields (`apiKey` = API token, `accountId`) for a "connect" UI.

## Use AI directly in custom workflows

```tsx
import { AI } from '@llmnative/react';

async function generateHeadline(title: string) {
  return AI.fetch(
    'Generate a product headline for {title}',
    { model: 'gemini/gemini-2.5-pro', temperature: 0.6 },
    { title }
  );
}
```

## Structured answers (CR-132)

A project asks for an answer in the shape it decides: a JSON Schema in `output`. The result carries `data`,
already validated, and the tokens used (`usage`). Every provider gives one: with its own mode where it has one
(Gemini and Vertex AI `responseSchema`, OpenAI `response_format: json_schema`, Anthropic a forced answer tool),
otherwise the framework puts the schema in the prompt and reads the JSON out of the answer. An answer that does
not follow the schema gets one correction (the same request, with the errors); then `AIOutputError`
(`code: 'invalid-output'`, `errors`), never data that does not follow it.

```ts
import { AIOutputError, type JsonSchema } from '@llmnative/react';

const schema: JsonSchema = {
  type: 'object',
  required: ['kind', 'services'],
  properties: {
    kind: { type: 'string', enum: ['person', 'company'] },
    services: { type: 'array', items: { type: 'string' } },
  },
};

const result = await provider.complete({
  prompt: 'Classify this request: {text}',
  data: { text },
  output: { schema, name: 'lead' },
  maxOutputTokens: 1024,
});
result?.type === 'text' && result.data;   // { kind: 'company', services: [...] }
result?.usage;                            // { inputTokens, outputTokens }
```

The schema subset: `object`, `array`, `string` (with `enum`), `number`, `integer`, `boolean`, `null`, `required`,
`description`, `nullable`, `minimum`/`maximum`, `minItems`/`maxItems`, `additionalProperties`.
`validateJsonSchema(schema, value)` and `extractJson(text)` are exported too. Not together with `tools`.

Each model says how it gives one (`AIModelDescriptor.structuredOutput`: `native` or `prompted`) and **where it
processes the data** (`dataRegion`: `eu`, `us`, `global`, a region id, or `unknown`). A provider declares only
what its endpoint guarantees: the API providers are `unknown`, Vertex AI takes it from its location.

## On a server (CR-132)

The same adapters run on a Node server, without React: `@llmnative/react/server` exports `createAIProvider`.
The key may be a function, read before each call (a token that expires).

```ts
import { createAIProvider } from '@llmnative/react/server';

const provider = createAIProvider('anthropic', process.env.ANTHROPIC_API_KEY!);
const result = await provider.complete({ prompt, output: { schema } });
```

## Vertex AI (CR-133)

Gemini and Claude on Google Cloud, through the same API as every provider (completions, attachments, reasoning,
structured answers, models with prices). No API key: a Google access token.

- **Location.** `eu` and `us` are the multi-regions (`aiplatform.<loc>.rep.googleapis.com`): the data stays there.
  `global` has no guarantee. A single region (`europe-west4`) works too, but the newest models are often only on the
  multi-regions: in November 2026 the Gemini 3.x models answered in the EU only on `eu`. Each model's `dataRegion`
  follows the location.
- **Models.** Taken from the catalog of the location (`publishers/google/models`, `publishers/anthropic/models`),
  text models only. Claude models answer through Anthropic's Messages format (`rawPredict`), the others through
  `generateContent`. Claude starts with a quota of 0 on a new project: ask Google for it.
- **Errors.** `VertexAIError` with `code`: `not-found` (the model is not in that location), `quota` (429),
  `forbidden`, `unauthorized`, `invalid`, `unavailable`. No prompt, answer or token in the message.

On a server (Cloud Functions, Cloud Run, a Node server):

```ts
import { createVertexAIProvider } from '@llmnative/react/server';

// On Google Cloud: the identity of the server (give its service account the role Vertex AI User).
// Elsewhere: GOOGLE_APPLICATION_CREDENTIALS, `gcloud auth application-default login`, or `serviceAccount`.
const vertex = await createVertexAIProvider({ projectId: 'my-project', location: 'eu' });
const result = await vertex.complete({ model: 'gemini-3.5-flash', prompt, output: { schema } });
```

`googleAccessToken()` gives the token alone (service account, application default credentials, metadata server),
renewed before it expires.

In the browser, through the app's server (CR-102): the browser knows project and location, the proxy puts the token.

```ts
const registry = createServerCredentialAIRegistry([{ id: 'vertex', projectId: 'my-project', location: 'eu' }], { scope });
// The server's lookup gives a fresh token as the key of `vertex`:
resolveServerCredentials(request, async (scope, provider) =>
  provider === 'vertex' ? { id: 'vertex', projectId: 'my-project', apiKey: await tokens.token() } : keysOf(scope)[provider]);
```

The token goes only to the hosts of Vertex AI, for that project (or the public catalog of the models).

## The page of the connections (CR-134)

`AIConnections` is the page where an app connects its AI providers: the providers of the framework (their fields,
check and models), the accounts of each (several keys, tried in order), the order the agents try the providers in,
the models of each with **where they process the data** and their price, and the **connectors of the app** (e.g. a
subscription that runs on a runner the app names). The app keeps the secrets behind its `AIConnectionStore`: the
page sends them once and never reads them back.

```tsx
import { AIConnections, type AIConnectionStore } from '@llmnative/react';

const store: AIConnectionStore = {
  load: () => api.get('/ai/connections'),                       // { providers, order?, exhausted? } — no secrets
  connect: (provider, fields) => api.post(`/ai/${provider}`, fields), // checks with the provider, { ok } | { ok: false, error }
  disconnect: (provider) => api.delete(`/ai/${provider}`),
  models: (provider) => api.get(`/ai/${provider}/models`),       // AIModelDescriptor[] with dataRegion
  // optional: addAccount, removeAccount, orderAccounts, setOrder, subscribe
};

<AIConnections
  store={store}
  region={{ preferred: 'eu', mode: 'recommend' }}   // 'require' refuses the others
  connectors={[{
    id: 'claude-code', label: 'Claude Code', connected,
    fields: [{ key: 'runnerUrl', label: 'Runner', type: 'text' }, { key: 'runnerToken', label: 'Access', type: 'password' }],
    connect: (fields) => api.post('/ai/claude-code', fields),
  }]}
/>
```

An empty secret field of a connected provider means "keep the saved one". `readOnly` shows what the app fixes in
code; `allow`/`hide` choose the providers; `renderProvider(id)` adds what the app sets on a connected provider.
`AIModelRegionBadge` and `isModelInRegion(model, rule)` serve the model pickers of an app.

### Connections as boxes (CR-157)

The page is built on two blocks an app can use for any connections of its own (e.g. the subscriptions on a runner),
so they all look the same: `ConnectionBoard`, a box per provider with how many connections it has, and
`ConnectionList`, the connections of one provider in the order they are used, to add, rename, order and revoke.

```tsx
import { ConnectionBoard, ConnectionList, Modal } from '@llmnative/react';

<ConnectionBoard
  items={[
    { id: 'claude-code', label: 'Claude Code', group: 'subscription', count: accounts.length },
    { id: 'openai', label: 'OpenAI', group: 'usage', count: 0 },     // "To connect"
  ]}
  onOpen={setOpen}
/>

{open && (
  <Modal title="Claude Code" position="right" onClose={() => setOpen(undefined)}>
    <ConnectionList
      items={accounts.map((a) => ({ id: a.id, label: a.label, at: a.at, exhaustedUntil: a.noCreditUntil }))}
      onReorder={(ids) => api.order(ids)}
      onRename={(id, label) => api.rename(id, label)}
      onRemove={(id) => api.remove(id)}
      renderAdd={(done) => <SignIn onDone={done} />}   // a key by the rules of the provider, or an OAuth sign-in
    />
  </Modal>
)}
```

In `AIConnections` the box always says how many keys a provider has; its modal lists them also with one, adds one
when the store has `addAccount`, renames when it has `renameAccount`, and revoking the last one disconnects it.

## Access the provider directly

Use hooks when you need direct provider access or diagnostics.

```tsx
import { useAIProvider, useAIProviderRegistry } from '@llmnative/react';

function AIStatus() {
  const provider = useAIProvider();
  const registry = useAIProviderRegistry();

  return (
    <pre>
      default: {provider?.id}
      available: {Object.keys(registry?.registry ?? {}).join(', ')}
    </pre>
  );
}
```

## Minimal configuration

```tsx
<App
  aiConfig={{
    openaiApiKey: import.meta.env.VITE_OPENAI_API_KEY,
    openRouterApiKey: import.meta.env.VITE_OPENROUTER_API_KEY,
    openCodeApiKey: import.meta.env.VITE_OPENCODE_API_KEY,
    deepSeekApiKey: import.meta.env.VITE_DEEPSEEK_API_KEY,
    geminiApiKey: import.meta.env.VITE_GEMINI_API_KEY,
    openAICompatible: {
      apiKey: import.meta.env.VITE_GATEWAY_API_KEY,
      baseUrl: import.meta.env.VITE_GATEWAY_BASE_URL,
      defaultModel: 'my-default-model',
    },
  }}
  providers={{
    services: {
      ai: 'openai',
    },
  }}
/>
```

If `services.ai` is omitted, the orchestrator picks the first configured provider in the runtime registry.

## Custom AIProvider

Use a custom provider when your app talks to:

- an internal proxy;
- a multi-vendor router;
- Azure-hosted variants;
- self-hosted inference;
- any service not covered by the built-in adapters.

```ts
import type {
  AICompleteRequest,
  AIProviderAdapter,
  AIProviderCapabilities,
} from '@llmnative/react';

class GatewayAIProvider implements AIProviderAdapter {
  id = 'gateway';
  label = 'Gateway';
  // CR-176: optional, the model an answer uses when it asks none.
  defaultModel = 'gateway/default';

  isConfigured() {
    return true;
  }

  async getCapabilities(): Promise<AIProviderCapabilities> {
    return {
      supportsTemperature: true,
      models: [
        {
          id: 'gateway/default',
          provider: 'gateway',
          model: 'default',
          label: 'Gateway / default',
        },
      ],
    };
  }

  async complete(request: AICompleteRequest) {
    const response = await fetch('/api/ai/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });

    const json = await response.json();
    return json.text ?? null;
  }
}
```

Register it:

```tsx
<App
  providers={{
    custom: { ai: new GatewayAIProvider() },
    services: { ai: 'custom' },
  }}
/>
```

## Relationship with API keys

The framework keeps API keys centralized at the `<App>` boundary through `aiConfig`. Components such as `Prompt` and `WorkflowAI` never receive raw API keys.

That means:

- switching providers does not change end-user component code;
- secrets/config stay centralized;
- provider availability can be diagnosed in one place;
- model discovery can be filtered to configured providers only.

## Browser CORS and the proxy service

Some providers work poorly or not at all when called directly from the browser because their endpoints reject CORS preflight requests.

Built-in AI adapters do not build proxy URLs themselves anymore. They use the framework fetch helpers, which delegate to `proxyFetch(...)`. When the active proxy provider is enabled, `proxyFetch(...)` rewrites outbound provider calls through that same-origin relay before issuing the request.

```tsx
<App
  aiConfig={{
    openCodeApiKey: import.meta.env.VITE_OPENCODE_API_KEY,
  }}
  providers={{
    proxy: {
      enabled: import.meta.env.VITE_PROXY_ENABLED === 'true',
    },
    services: {
      ai: 'opencode',
      proxy: 'viteDevProxy',
    },
  }}
/>
```

This does not eliminate the need for a relay somewhere, but it does make the relay contract framework-native so browser apps can adopt it without custom per-provider wiring.

Important boundary:

- `proxyFetch(...)` belongs to the library runtime
- the `/api/proxy` route belongs to the application project

Scaffolded Vite projects generate that relay as a dedicated app-level file (`dev/proxy.ts`) when `--proxy-provider=viteDevProxy` is selected.

See [Proxy relay](/docs/proxy) for the detailed architecture.
