import './globals.css';
export { default as App, AppProvider } from './App';
export { useMenu } from './App';
export type { AppProps, AppProviderProps, AppProvidersConfig, MenuConfig } from './App';
export type { AIConfig, FirebaseConfig } from './Config';
export type {
    ServicesConfig,
    SupabaseProviderConfig,
    GoogleProviderConfig,
    MockProviderConfig,
    DataDriverName,
    StorageDriverName,
    AuthDriverName,
    EmailSendDriverName,
    AIDriverName,
} from './providers/manifest';
export type { ProxyConfig, GitHubAuthConfig } from './Config';
export {
    Head,
    HeadProvider,
    DEFAULT_DOCUMENT_HEAD,
    DEFAULT_HEAD_APP_NAME,
    DEFAULT_LANGUAGE_HEAD,
    useAssetsHead,
    useDocumentHead,
    useHead,
    useHeadLinks,
    useLanguageHead,
    usePaginationHead,
    usePwaHead,
    useSchemaOrgHead,
    useSocialHead,
} from './Head';
export type {
    HeadController,
    AssetsHeadState,
    DocumentBaseHead,
    DocumentHeadState,
    DocumentHttpEquivMeta,
    HeadFontAsset,
    HeadLinkDescriptor,
    HeadLinksState,
    HeadMetaAttributes,
    HeadProviderProps,
    HeadScriptAsset,
    HeadStyleAsset,
    LanguageAlternateLink,
    LanguageHeadState,
    OpenGraphHeadState,
    PageMetadataState,
    PaginationHeadState,
    PwaIconLink,
    PwaHeadState,
    SchemaOrgHeadState,
    SchemaOrgJson,
    SocialHeadState,
    TwitterHeadState,
} from './Head';
export { useTheme, useThemeController, BUILT_IN_THEMES, BUILT_IN_THEME_IDS } from './Theme';
export {
    I18nProvider,
    useI18n,
    interpolate,
    defineLocaleMessages,
    createTranslations,
} from './I18n';
export type { I18nDict, I18nConfig, I18nController, I18nTranslations, I18nLocale } from './I18n';
export * as locales from './conf/i18n';
export type {
    AppThemeProviderConfig,
    BuiltInThemeId,
    CardTheme,
    ColorScale,
    GalleryTheme,
    ListCardTheme,
    MenuTheme,
    ModalTheme,
    ProviderSwitcherTheme,
    ToolbarTheme,
    TableTheme,
    Theme,
    ThemeConfig,
    ThemeController,
    ThemeMode,
    ThemeDefinition,
    ThemePresetConfig,
} from './Theme';
export { AuthButton, useAccessToken, getAccessToken } from './auth';
// CR-127 — the access screens, the gate without a redirect, the binding to the auth provider.
export * from './components/auth';
export { useGlobalVars, getGlobalVars, setGlobalVars, removeGlobalVars} from './Global';

// Providers
export type { DataProviderAdapter, FieldValue, RecordProps, RecordArray, DatabaseOptions, DBConfig, ReadOptions, WhereClause, OrderClause, Condition, DataProviderErrorCode } from './providers/data/DataProvider';
export { DataProviderError } from './providers/data/DataProvider';
export { toDataProviderError } from './providers/data/query';
export { useDataSubscription } from './providers/data/useDataSubscription';
export type { DataSubscriptionOptions, DataSubscriptionState } from './providers/data/useDataSubscription';
export type { OrderConfig, OrderDirection } from './libs/order';
export { Order } from './libs/order';
export { PromptUtils } from './libs/promptUtils';
export type { PromptAction, PromptStatusItem, PromptRunStats } from './components/widgets/Prompt';
export type { TableHeaderProp, TableReorderHandler, TableReorderMeta, TableSelectionChangeHandler, TableSelectionState } from './components/ui/Table';
export type { GalleryRecord, GallerySelectionChangeHandler, GallerySelectionState } from './components/ui/Gallery';
export type {
    GridAction,
    GridActions,
    GridAfterActionArgs,
    GridAfterActionHandler,
    GridArrayProps,
    GridBoardCardContext,
    GridBoardColumn,
    GridBoardViewConfig,
    GridColumn,
    GridCoreProps,
    GridDBPath,
    GridDBQuery,
    GridDBProps,
    GridFooterContext,
    GridFormContext,
    GridGalleryField,
    GridGalleryViewProps,
    GridGalleryViewConfig,
    GridFilterConfig,
    GridFilterOption,
    GridFilterToggleConfig,
    GridFilterSelectConfig,
    GridFilterMultiSelectConfig,
    GridFilterDateRangeConfig,
    GridFilterNumberRangeConfig,
    GridHeaderContext,
    GridLayout,
    GridViewId,
    GridCustomView,
    GridCustomViewContext,
    GridMutationDeleteArgs,
    GridMutationDeleteHandler,
    GridMutationSaveArgs,
    GridMutationSaveHandler,
    GridReorderHandler,
    GridReorderMeta,
    GridRecordKey,
    GridProps,
    GridSearchConfig,
    GridSelectionChangeHandler,
    GridSelectionMode,
    GridSelectionState,
    GridSticky,
    GridTableViewProps,
    GridTableViewConfig,
    GridViewsConfig,
    GridCellContext,
} from './components/widgets/Grid';
export type { ProviderConfigurable, ProviderConfigurationState } from './providers/ProviderConfiguration';
export { getProviderConfigurationState } from './providers/ProviderConfiguration';
export type { ProviderAdapterMap, ProviderService, SetProviderFn, ProviderRegistrySnapshot } from './providers/ProviderRegistryContext';
export { useSetProvider, useProvider } from './providers/ProviderRegistryContext';
export type { ProviderSessionCredential, ProviderSessionAssignment, ProviderSessionResponse, ProviderSessionFactory, SwitchProviderSessionFn, ProviderSessionSwitchOptions, ProviderSessionSwitchResult } from './providers/ProviderSession';
export { useProviderSession, registerProviderSessionFactory } from './providers/ProviderSession';
export type { ApiProviderAdapter, ApiProviderRequest } from './providers/api/ApiProvider';
export { useApiProvider } from './providers/api/ApiProvider';
export type { DirectApiProviderConfig } from './providers/api/direct';
export { DirectApiProviderAdapter } from './providers/api/direct';
export { MockApiProviderAdapter } from './providers/api/mock';
export type { FirebaseApiProviderConfig } from './providers/api/firebase';
export { FirebaseApiProviderAdapter } from './providers/api/firebase';
export type { SupabaseApiProviderConfig } from './providers/api/supabase';
export { SupabaseApiProviderAdapter } from './providers/api/supabase';
export type { MotionEffect, MotionReference, MotionRegistry, MotionStyle, MotionTransition, ReducedMotionMode, ResolvedMotionEffect } from './motion';
export { createMotionTransition, resolveMotionEffect, useEnterMotion, useMotionEffect, useMotionState, usePressMotion } from './motion';
export { FirebaseDataProvider } from './providers/data/firebase';
export { FirestoreDataProvider } from './providers/data/firestore';
export type { FirestoreDataProviderConfig } from './providers/data/firestore';
export { SupabaseDataProvider } from './providers/data/supabase';
export { MockDataProvider } from './providers/data/mock';
export { useDataProvider, DataProvider } from './providers/data/DataProviderContext';
export type { StorageProviderAdapter, UploadOptions, StorageOptions, DeleteOptions, MoveOptions, ListOptions, StorageFileInfo, UploadHandle } from './providers/storage/StorageProvider';
export { FirebaseStorageProvider } from './providers/storage/firebase';
export type { FirebaseStorageProviderConfig } from './providers/storage/firebase';
export { SupabaseStorageProvider } from './providers/storage/supabase';
export { useStorageProvider, StorageProvider } from './providers/storage/StorageProviderContext';
export type {
    AuthProviderAdapter,
    AuthIntent,
    AuthSignInOptions,
    UserProfile,
    AuthSignUpInput,
    AuthSignUpResult,
    AuthLinkOptions,
    AuthEmailCodeOptions,
    AuthErrorReason,
} from './providers/auth/AuthProvider';
export { AuthFlowError } from './providers/auth/AuthProvider';
export { MockAuthProvider } from './providers/auth/mock/MockAuthProvider';
export type { MockAuthProviderOptions, MockAuthAccount } from './providers/auth/mock/MockAuthProvider';
export { useAuthProvider, AuthProvider } from './providers/auth/AuthProviderContext';
export { GoogleAuthProvider } from './providers/auth/google/GoogleAuthProvider';
export type { FirebaseAuthProviderOptions, FirebaseSignInOptions } from './providers/auth/firebase/FirebaseAuthProvider';
export { FirebaseAuthProvider } from './providers/auth/firebase/FirebaseAuthProvider';
export { callFirebaseFunction } from './providers/firebase-init';
export { SupabaseAuthProvider } from './providers/auth/supabase/SupabaseAuthProvider';
export { DropboxAuthProvider } from './providers/auth/dropbox/DropboxAuthProvider';
export { GitHubAuthProvider } from './providers/auth/github/GitHubAuthProvider';
export type { GitHubSessionProfile } from './providers/auth/github/GitHubAuthProvider';
export type { CredentialsAdapter } from './providers/credentials/CredentialsProvider';
export { useCredentialsProvider } from './providers/credentials/CredentialsProviderContext';
export { GoogleServiceAccountProvider } from './providers/credentials/google/GoogleServiceAccountProvider';
export type { EmailSendAdapter, EmailSendParams, EmailSendResult, EmailAddress, EmailRecipient, EmailAttachment } from './providers/email/EmailSend';
export type { EmailReadAdapter, EmailMessage, EmailReadAttachment, EmailReadStart, EmailReadBatch, EmailReadOptions, EmailReadRangeOptions, EmailReadRangeBatch } from './providers/email/EmailRead';
export { EmailProviderError } from './providers/email/EmailError';
export type { EmailProviderErrorCode } from './providers/email/EmailError';
export type { EmailSendProviderId, EmailReadProviderId } from './providers/email/definitions';
export { EMAIL_SEND_PROVIDER_DEFINITIONS, EMAIL_READ_PROVIDER_DEFINITIONS } from './providers/email/definitions';
export { ResendEmailSender } from './providers/email/resend/ResendEmailSender';
export type { ResendEmailSenderConfig } from './providers/email/resend/ResendEmailSender';
export { BrevoEmailSender } from './providers/email/brevo/BrevoEmailSender';
export type { BrevoEmailSenderConfig } from './providers/email/brevo/BrevoEmailSender';
export { GmailEmailSender } from './providers/email/gmail/GmailEmailSender';
export type { GmailEmailSenderConfig } from './providers/email/gmail/GmailEmailSender';
export { GMAIL_SCOPES } from './providers/email/gmail/gmailApi';
export type { GmailAuth } from './providers/email/gmail/gmailApi';
export type { BuildManifest, BuildArtifacts, DeployOptions, DeployResult, Deployment, PublishProviderAdapter } from './providers/publish/PublishProvider';
export type { PublishProviderId } from './providers/publish/definitions';
export { PUBLISH_PROVIDER_DEFINITIONS } from './providers/publish/definitions';
export type { IconProviderAdapter, IconComponentProps } from './providers/icon/IconProvider';
export { LucideIconProvider } from './providers/icon/LucideIconProvider';
export { PhosphorIconProvider } from './providers/icon/PhosphorIconProvider';
export type { PhosphorWeight } from './providers/icon/PhosphorIconProvider';
export { IconProvider, useIconProvider, useIconController } from './providers/icon/IconProviderContext';
export type { AppIconProviderConfig, IconController } from './providers/icon/IconProviderContext';
export { GoogleMapsProvider, useGoogleMapsConfig } from './providers/googleMaps/GoogleMapsProviderContext';
export { loadGoogleMaps } from './providers/googleMaps/loadGoogleMaps';
export type { GoogleMapsConfig } from './providers/googleMaps/loadGoogleMaps';
export { useEmailSendProvider, useEmailReadProvider, EmailSendProvider, EmailReadProvider } from './providers/email/EmailProviderContext';
export type {
    AIRequestOptions, AIReasoningLevel, AIAttachment, AIProviderAdapter, AIKeyValidationResult, AIModelDescriptor, AIModelPricing, DiscoveredAIModel, AIProviderCapabilities, AIModelsError, AIModelCatalog, AIProviderDefinition,
    AICompleteRequest, AICompleteResult, AIConversationTurn, AIToolDefinition, AIToolCall, AIToolResult, CloudflareProviderOptions,
    AIStructuredOutput, AIStructuredOutputMode, AIUsage, AIDataRegion, AICredential, JsonSchema, JsonSchemaType,
    VertexLocation, VertexProviderOptions, VertexAIErrorCode,
    AIConnectionStore, AIConnectionsSnapshot, AIConnectionResult, AIConnectionAccount, AIProviderConnectionView, AIConnectionExhausted, AIConnector, AIRegionRule,
    ServerAIProviderConnection, ServerAIConnection, ModelIdentity, ModelIdentityEntry, ModelIdentityIndex, ResolvedModel, ModelOffer, ModelCost,
} from './providers/ai';
export { createAIProviderRegistry, createAIProvider, getAIModelCatalog, AI_MODELS_FRESH_MS, formatAIModelRef, parseAIModelRef, isFreeAIModel, describeAIModel, withModelsDevNames, AIOutputError, AINoModelError, validateJsonSchema, extractJson, isModelInRegion, createVertexProviderDefinition, VERTEX_PROVIDER_DESCRIPTOR, vertexHost, vertexDataRegion, isVertexClaudeModel, VertexAIError, AI_PROVIDER_DEFINITIONS, AI_PROVIDER_DESCRIPTORS, OPENAI_COMPATIBLE_PROVIDER_DESCRIPTOR, CLOUDFLARE_PROVIDER_DESCRIPTOR, createCloudflareProviderDefinition, toProviderDescriptor, createServerCredentialAIRegistry, serverCredential, SERVER_CREDENTIAL_PREFIX, AI_PROVIDER_HOSTS, isAIProviderTarget, canonicalModelName, buildModelIdentityIndex, resolveModel, modelOffers, loadModelIdentityIndex } from './providers/ai';
export type { ProviderDescriptor, ProviderCredentialField } from './providers/ProviderDescriptor';
export { useAIProvider, useAIProviderRegistry, AIProvider } from './providers/ai/AIProviderContext';
export { proxyFetch, useProxy, configureProxy, isProxyEnabled } from './providers/proxy';
export { googleGetAccessToken } from './providers/auth/google/GoogleAuth';
export { getKeywordIdeas } from './providers/seo/google/keyword';
export { getGoogleTrendsData, getGoogleTrendsRelated } from './providers/seo/google/trend';

export { dropBox, useDropBoxConnect, DropBoxConnectButton } from './providers/storage/dropbox';
export { default as scrape } from './providers/scrape';
export * from './components';
export * from './libs';
export * from './pages';
