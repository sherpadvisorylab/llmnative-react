import React, {createContext, useState, ReactNode, useRef, useEffect} from 'react';
import {GlobalProvider} from "./Global";

export type FirebaseConfig = {
    apiKey: string;
    authDomain: string;
    databaseURL: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
    measurementId: string;
};

export type GoogleOAuth2 = {
    clientId: string;
    scope?: string;
};

export type GoogleServiceAccount = {
    type: string;
    project_id: string;
    private_key_id: string;
    private_key: string;
    client_email: string;
    client_id: string;
    auth_uri: string;
    token_uri: string;
    auth_provider_x509_cert_url: string;
    client_x509_cert_url: string;
};

export type GoogleConfig = {
    oAuth2: GoogleOAuth2;
    serviceAccount?: GoogleServiceAccount;
    developerToken?: string;
}

export type DropboxConfig = {
    clientId: string;
    rootPath: string;
};

/** Sign-in with GitHub through the app's server (CR-104): where its session endpoints live (login, me, logout). */
export type GitHubAuthConfig = {
    sessionUrl: string;
};

export type AIConfig = {
    geminiApiKey?: string;
    openaiApiKey?: string;
    deepSeekApiKey?: string;
    openRouterApiKey?: string;
    openCodeApiKey?: string;
    /** OpenCode Go: the API key of the subscription (CR-118). */
    openCodeGoApiKey?: string;
    anthropicApiKey?: string;
    mistralApiKey?: string;
    glmApiKey?: string;
    groqApiKey?: string;
    /** Cloudflare Workers AI — both apiToken and accountId are required (the account id is part of every URL). */
    cloudflare?: {
        apiToken?: string;
        accountId?: string;
        defaultModel?: string;
        /** Keep models that require the Workers Paid plan in model discovery. Default: false. */
        includePaidModels?: boolean;
    };
    /**
     * Vertex AI (CR-133): project and location, and an access token. In a browser the token is normally the
     * placeholder of a server-held credential (createServerCredentialAIRegistry), which the app's proxy turns
     * into a fresh token; on a server use createVertexAIProvider from `@llmnative/react/server`.
     */
    vertex?: {
        projectId?: string;
        location?: string;
        accessToken?: string;
        defaultModel?: string;
    };
    openAICompatible?: {
        apiKey?: string;
        baseUrl?: string;
        modelsUrl?: string;
        chatCompletionsUrl?: string;
        defaultModel?: string;
        label?: string;
        fallbackModels?: string[];
    };
};

export type ScrapeConfig = {
    serpApiKey?: string;
};

export type ProxyConfig = {
    enabled?: boolean;
    route?: string;
    /**
     * CR-160: the headers of the app added to every request that goes through the proxy (e.g. the session the proxy
     * reads to know who asks), read at each request so that a token that expires is renewed. Never on a request that
     * goes out directly. They win over a header of the request with the same name.
     */
    headers?: () => HeadersInit | Promise<HeadersInit>;
};

export type SupabaseConfig = {
    url: string;
    anonKey: string;
    /** Default storage bucket name. Falls back to "public" if omitted. */
    bucket?: string;
    /** Primary-key column name in Supabase tables. Default: "id". */
    primaryKey?: string;
};

export type Config = {
    title: string;
    firebase?: FirebaseConfig;
    google?: GoogleConfig;
    dropbox?: DropboxConfig;
    github?: GitHubAuthConfig;
    supabase?: SupabaseConfig;
    ai?: AIConfig;
    scrape?: ScrapeConfig;
    proxy?: ProxyConfig;
};

type ConfigChangeHandler = (newConfig: Config, prevConfig: Config | null) => void;

let currentConfig: Config | undefined = undefined;


const ConfigContext = createContext<Config | null>(null);
const ConfigUpdateContext = createContext<(cfg: Config) => void>(() => {});

const configChangeHandlers: Set<ConfigChangeHandler> = new Set();

export const onConfigChange = (fn: ConfigChangeHandler) => {
    configChangeHandlers.add(fn);
    if (currentConfig) fn(currentConfig, null);
};

export const RuntimeProvider = ({
                                   children,
                                   defaultConfig,
                               }: {
    children: ReactNode;
    defaultConfig: Config;
}) => {
    const [config, setConfig] = useState<Config>(initConfig(defaultConfig));
    const prevConfigRef = useRef<Config | null>(null);

    useEffect(() => {
        const prev = prevConfigRef.current;

        if (prev !== config) {
            currentConfig = config;
            for (const handler of configChangeHandlers) {
                handler(config, prev);
            }
        }

        prevConfigRef.current = config;
    }, [config]);

    return (
        <ConfigContext.Provider value={config}>
            <ConfigUpdateContext.Provider value={setConfig}>
                <GlobalProvider>
                    {children}
                </GlobalProvider>
            </ConfigUpdateContext.Provider>
        </ConfigContext.Provider>
    );
};

const initConfig = (defaultConfig: Config): Config => {
    currentConfig = defaultConfig;

    // Fire handlers synchronously so dependent modules (e.g. proxy) are configured
    // before the first render — useEffect fires too late for isProxyEnabled() checks.
    for (const handler of configChangeHandlers) {
        handler(currentConfig, null);
    }

    return currentConfig;
}

export const getConfig = () => currentConfig;
