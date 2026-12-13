/**
 * 客户端安全审计日志云端上报配置契约（issue #148080）。
 */
export type SecurityAuditLogModule = 'sandbox' | 'sensitive' | 'runtime';
export declare const SECURITY_AUDIT_LOG_MODULES: readonly SecurityAuditLogModule[];
export interface RemoteAuditModuleConfig {
    enabled?: boolean;
}
export interface RemoteAuditInternalConfig {
    batchSize?: number;
    flushIntervalMs?: number;
    maxEventsPerMinute?: number;
}
export interface RemoteSecurityAuditLogConfig {
    sandbox?: RemoteAuditModuleConfig;
    sensitive?: RemoteAuditModuleConfig;
    runtime?: RemoteAuditModuleConfig;
    _internal?: RemoteAuditInternalConfig;
}
export interface ResolvedAuditInternalPolicy {
    batchSize: number;
    flushIntervalMs: number;
    maxEventsPerMinute: number;
}
export interface ResolvedSecurityLogReportPolicy {
    modules: Record<SecurityAuditLogModule, boolean>;
    internal: ResolvedAuditInternalPolicy;
}
export declare const DEFAULT_AUDIT_BATCH_SIZE = 50;
export declare const MIN_AUDIT_BATCH_SIZE = 1;
export declare const MAX_AUDIT_BATCH_SIZE = 100;
export declare const DEFAULT_AUDIT_FLUSH_INTERVAL_MS = 10000;
export declare const MIN_AUDIT_FLUSH_INTERVAL_MS = 2000;
export declare const MAX_AUDIT_FLUSH_INTERVAL_MS = 300000;
export declare const DEFAULT_AUDIT_MAX_EVENTS_PER_MINUTE = 500;
export declare const MIN_AUDIT_MAX_EVENTS_PER_MINUTE = 10;
export declare const MAX_AUDIT_MAX_EVENTS_PER_MINUTE = 2000;
export declare function resolveAuditInternalPolicy(raw: unknown): ResolvedAuditInternalPolicy;
/**
 * 解析安全审计日志上报策略；缺省或非布尔 `enabled === true` 的模块一律按关闭处理。
 */
export declare function resolveSecurityLogReportPolicy(productConfig: unknown): ResolvedSecurityLogReportPolicy;
export declare function isAnySecurityLogReportModuleEnabled(policy: ResolvedSecurityLogReportPolicy): boolean;
