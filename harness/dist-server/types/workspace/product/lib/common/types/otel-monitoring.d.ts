export interface RemoteOtelMonitoring {
    managed?: boolean;
    enabled?: boolean;
    version?: number;
}
export interface OtelMonitoringState {
    enabled: boolean;
    version: number;
}
/** Secrets belong only to this in-memory configuration, never ProductConfiguration. */
export interface ManagedOtelConfig extends OtelMonitoringState {
    endpoint?: string;
    headers?: Record<string, string>;
    logging: {
        logUserPrompts: boolean;
        logToolDetails: boolean;
        logToolContent: boolean;
    };
}
/** 企业关闭或生效配置不可用时的托管配置：不导出、不记录，也不回退本机出口。 */
export declare function disabledManagedOtelConfig(version: number): ManagedOtelConfig;
export declare function resolveOtelMonitoringState(product: unknown): OtelMonitoringState | undefined;
export declare function resolveManagedOtelConfig(raw: unknown): ManagedOtelConfig | 'unmanaged' | 'invalid';
