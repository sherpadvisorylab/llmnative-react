import { createOpenAICompatibleProviderDefinition } from './openaiCompatible';

export const GLM_PROVIDER_DEFINITION = createOpenAICompatibleProviderDefinition({
    id: 'glm',
    label: 'ZhipuAI (GLM)',
    description: 'Zhipu AI\'s GLM model family.',
    configKey: 'glmApiKey',
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    dashboardUrl: 'https://bigmodel.cn/usercenter/apikeys',
    credentialsHint: 'Zhipu BigModel → User Center → API Keys → Create Key.',
});
