export type IntegrationIconOverride = {
    type: 'builtin';
    value: string;
} | {
    type: 'url';
    value: string;
};
export type IntegrationConnectBehaviorOverride = 'openWebview' | 'openBrowser';
export interface IntegrationLocalizedText {
    messageId?: string;
    defaultMessage?: string;
    locales?: Record<string, string>;
}
export interface IntegrationOverrideConfig {
    id: string;
    icon?: IntegrationIconOverride;
    connectBehavior?: IntegrationConnectBehaviorOverride;
    connectUrl?: string;
    actionLabel?: IntegrationLocalizedText;
    enabled?: boolean;
    group?: string;
    order?: number;
    name?: IntegrationLocalizedText;
    description?: IntegrationLocalizedText;
}
export interface IntegrationGroupOverride {
    id: string;
    enabled?: boolean;
    order?: number;
    label?: IntegrationLocalizedText;
}
export interface SupportFeatures {
    RedirectUrl: boolean;
    MultiType: boolean;
}
export interface IntegrationOverridesConfiguration {
    builtins?: Record<string, boolean>;
    additional?: IntegrationOverrideConfig[];
    groups?: IntegrationGroupOverride[];
    SupportFeatures?: SupportFeatures;
}
