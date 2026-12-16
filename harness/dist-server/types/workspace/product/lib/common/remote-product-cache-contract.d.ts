import type { ProductConfiguration } from './types/index.js';
/**
 * 远端 Product 缓存的逻辑作用域。
 *
 * CloudProductManager 用它分片进程内 L1、last-good 与 singleflight；
 * v2 持久化 L2 使用同一稳定 scopeHash；legacy userId record 只用于受约束迁移与回滚双写。
 */
export interface RemoteProductCacheScope {
    uid?: string;
    accountType?: string;
    enterpriseId?: string;
    oneidAccountId?: string;
    idp?: string;
    endpoint?: string;
    configUrl?: string;
    configDisabled?: boolean;
    networkEnvironment?: string;
    authDomain?: string;
}
/** Hashes an already ordered cache identity without exposing its source fields in indexes or logs. */
export declare function hashRemoteProductCacheIdentity(identity: ReadonlyArray<string | null | undefined>): string;
/** 构造与 Desktop refresh key 相同的稳定、无原文作用域摘要。 */
export declare function buildRemoteProductCacheScopeHash(scope: RemoteProductCacheScope): string | undefined;
/** @deprecated 名称保留兼容；返回值已是 scopeHash，不再包含原始 scope 字段。 */
export declare function buildRemoteProductCacheScopeKey(scope: RemoteProductCacheScope): string | undefined;
/** 远端模型目录的结构完整性元数据；本身不决定缓存是否可写。 */
export interface RemoteProductCompleteness {
    hasModels: boolean;
    modelCount: number;
    hasCliAgent: boolean;
    hasCliAgentModels: boolean;
    cliAgentModelCount: number;
}
/**
 * 只描述远端原始 payload 的模型目录形状，不合并本地配置，也不校验模型引用。
 */
export declare function inspectRemoteProductCompleteness(configuration: ProductConfiguration | undefined): RemoteProductCompleteness;
