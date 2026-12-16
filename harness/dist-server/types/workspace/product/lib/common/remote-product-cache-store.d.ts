import type { LocalStorage } from '../../../runtime/lib/common/index.js';
import { type RemoteProductCacheScope, type RemoteProductCompleteness } from './remote-product-cache-contract.js';
import type { ProductConfiguration } from './types/index.js';
export declare const REMOTE_PRODUCT_CACHE_LEGACY_KEY = "cloud_product_config_cache";
export declare const REMOTE_PRODUCT_CACHE_V2_KEY = "cloud_product_config_cache_v2";
export declare const REMOTE_PRODUCT_CACHE_SCHEMA_VERSION = 2;
export declare const REMOTE_PRODUCT_CACHE_MAX_RECORDS = 20;
export interface RemoteProductCacheRecordV2 {
    schemaVersion: typeof REMOTE_PRODUCT_CACHE_SCHEMA_VERSION;
    scopeHash: string;
    ownerHash: string;
    storedAt: number;
    recordRevision: number;
    catalogHash: string;
    completeness: RemoteProductCompleteness;
    data: ProductConfiguration;
}
/** Hashes only catalog-bearing fields; callers may log the digest, never the source payload. */
export declare function computeRemoteProductCatalogHash(data: ProductConfiguration): string;
/**
 * Explicit-scope migration is fail-closed: each payload-provable constraint must
 * be present and equal. Missing legacy metadata cannot become a canonical v2 hit.
 */
export declare function legacyRecordProvesScope(data: ProductConfiguration, userId: string, scope?: RemoteProductCacheScope): boolean;
/**
 * 降级展示读取的结果。
 *
 * `readForDisplay` 只服务于「无网 / 弱网首屏」：允许把不能证明完整身份的 v1 记录
 * 拿出来先渲染，调用方必须把它当 `degraded` 展示，绝不能升级成权威 overlay。
 */
export interface RemoteProductDisplayRecord {
    data: ProductConfiguration;
    storedAt: number;
    /** `v2` 为可定位到具体 scope 的记录；`legacy-unproven` 为身份维度缺失的 v1 记录。 */
    provenance: 'v2' | 'legacy-unproven';
}
/**
 * Versioned L2 store. Every read-modify-write transaction is serialized for
 * the injected LocalStorage instance so concurrent async updates cannot drop records.
 */
export declare class RemoteProductCacheStore {
    private readonly localStorage;
    constructor(localStorage: LocalStorage);
    read(userId: string, scope?: RemoteProductCacheScope): Promise<RemoteProductCacheRecordV2 | undefined>;
    /**
     * 降级展示读取：返回记录本身而不是只返回 payload，让调用方用 `storedAt` 自行判断新鲜度。
     *
     * 与 {@link read} 的差别只有两点，都不改变权威路径：
     * - 不满足 `legacyRecordProvesScope`（如缺身份维度）但仍有 `scopeHash` 或 payload 完整一致的 v1 记录，标 `legacy-unproven` 返回；
     * - 降级记录不迁移、不写盘，也不进入 L1。
     *
     * 升级后首次离线启动只有 v1 记录时，这是唯一还能给首屏模型数据的路径。
     */
    readForDisplay(userId: string, scope?: RemoteProductCacheScope): Promise<RemoteProductDisplayRecord | undefined>;
    write(userId: string, data: ProductConfiguration, scope?: RemoteProductCacheScope): Promise<RemoteProductCacheRecordV2 | undefined>;
    private migrateLegacy;
    private createRecord;
    private readV2Records;
    private readLegacyRecord;
    private reconcileLegacyRecord;
    private runSerialized;
}
