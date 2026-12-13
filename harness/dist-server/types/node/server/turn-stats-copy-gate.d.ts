export interface TurnStatsCopyGateConfig {
    productFeatures?: Partial<Record<string, boolean>>;
    networkEnvironment?: string;
}
export declare function resolveTurnStatsCopyEnabled(config: TurnStatsCopyGateConfig | undefined, env?: {
    NODE_ENV?: string;
    WORKBUDDY_NODE_ENV?: string;
}): boolean;
