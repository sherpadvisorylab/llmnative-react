import { createOpenAICompatibleProviderDefinition } from './openaiCompatible';

export const OPENAI_PROVIDER_DEFINITION = createOpenAICompatibleProviderDefinition({
    id: 'openai',
    label: 'OpenAI',
    description: 'GPT models via the OpenAI API.',
    configKey: 'openaiApiKey',
    baseUrl: 'https://api.openai.com/v1',
    dashboardUrl: 'https://platform.openai.com/api-keys',
    credentialsHint: 'OpenAI dashboard → API keys → Create new secret key.',
    structuredOutput: 'native',
    maxTokensField: 'max_completion_tokens',
});

