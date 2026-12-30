import { Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { LocalStorage, UserinfoProvider } from '../../../runtime/lib/common/index.js';
import { type ConfigFetchAttemptOptions, NetworkFailoverRuntime } from './network-failover-runtime.js';
import { CloudProductManager, ProductPolicyEnvelopeReceipt, ProductPolicyEnvelopeSink } from './product-protocol.js';
import { type RemoteProductCacheScope } from './remote-product-cache-contract.js';
import { type RemoteProductDisplayRecord } from './remote-product-cache-store.js';
import { GitInfoCollector } from './repository-protocol.js';
import { ProductConfiguration } from './types/index.js';
export declare class CloudProductManagerImpl implements CloudProductManager {
    /**
     * 打进日志的安全请求头白名单，按小写匹配。均为客户端注入且影响 /v3/config 返回配置的头，便于排障。
     */
    private static readonly LOGGABLE_HEADERS;
    configuration: ProductConfiguration | undefined;
    private memCache;
    protected readonly logger: Logger;
    protected readonly restOperations: RestOperations;
    protected readonly localStorage: LocalStorage;
    protected readonly userinfoProvider: UserinfoProvider;
    protected readonly gitInfoCollector: GitInfoCollector;
    protected readonly failoverRuntime?: NetworkFailoverRuntime;
    protected readonly policyEnvelopeSink?: ProductPolicyEnvelopeSink;
    protected retrying: boolean;
    /** 上次打印详细错误日志的时间戳，用于去重 */
    private lastErrorLoggedAt;
    /** 上次远端失败时间；冷却期内直接回 last-good，不再打 /v3/config。 */
    private lastRemoteFailureAt;
    /** 进行中的 fetch；同一缓存 scope + 请求 identity 才允许合并。 */
    private readonly fetchInFlight;
    /**
     * legacy-user L1 分片索引：owner 摘要 → 该用户各请求目标用过的 L1 分片摘要。
     * `fetch()` 的 L1 key 含 endpoint/url，`reset(userId)` 只有 userId，必须靠索引反查。
     */
    private readonly legacyMemCacheKeys;
    protected init(): void;
    /**
     * 获取产品配置。
     * 1. L1 内存缓存未过期 → 直接返回。
     * 2. L1 过期 → 远程拉取，成功更新 L1 + L2 磁盘缓存并返回。
     * 3. 远程失败 → 后台并行 retry（retrying flag 保证单并发），同时：
     *    a. 优先返回 L1 旧数据（最新，已在内存）
     *    b. L1 无数据则从同 scope 的 v2 磁盘缓存读取（不校验 TTL）
     *    c. 磁盘也无则 error 日志，返回空对象
     * 全程不抛错。
     * @param url 远端配置接口地址
     * @param endpoint 本次 sync 已合并的最终 endpoint（`ctx.current.endpoint`），由调用方
     * （`CloudProductProvider`）显式传入。不传时回退到 `ProductManager.getEndpoint()`。
     * @returns 产品配置
     */
    fetch(url: string, endpoint?: string, scope?: RemoteProductCacheScope): Promise<ProductConfiguration>;
    private fetchExclusive;
    /** 供认证请求容灾耗尽时使用：只读同用户 last-good，不触发网络或缓存写入。 */
    getLastGoodConfiguration(userId: string, scope?: RemoteProductCacheScope): Promise<ProductConfiguration | undefined>;
    /** 弱网首屏降级展示：只读磁盘，不请求网络、不迁移、不写 L1/L2；读失败按未命中处理。 */
    getDisplayConfiguration(userId: string, scope: RemoteProductCacheScope): Promise<RemoteProductDisplayRecord | undefined>;
    /**
     * 读取当前用户的 last-good 配置：过期 L1 → L2 磁盘缓存，均不校验 TTL。
     *
     * 两条降级路径共用同一判定，避免各写一份顺序而漂移（issue #59355）：
     * - {@link fetch} 的 catch 分支（远端抛错）；
     * - {@link acceptProductConfiguration} 的 gate 不通过分支（HTTP 200 空/精简响应）。
     *
     * @param userId 无 userId 时无从定位缓存分片，直接返回 undefined
     */
    protected readLastGoodConfiguration(userId?: string, cacheScopeHash?: string, scope?: RemoteProductCacheScope): Promise<ProductConfiguration | undefined>;
    /**
     * 并发受控的远端重试拉取，指数退避，重试5次（1s/2s/4s/8s/16s），成功同时更新 L1 + L2 缓存。
     * 如果有正在进行中的 retry，则跳过，不启动新的 retry。
     * @param url 远端配置接口地址
     * @param userId 用户ID
     */
    fetchWithRetry(url: string, userId: string, scope?: RemoteProductCacheScope, endpoint?: string): Promise<void>;
    /**
     * 1/2/4/8/16s 后台重试只留给「还没有容灾 runtime」的旧链路，且不能对终态 HTTP 再打。
     * 502/503 在无 runtime 时仍走旧退避（CodeBuddy）；WorkBuddy 绑定了 runtime 后整段跳过。
     */
    protected shouldStartBackgroundRetry(error: unknown): boolean;
    /**
     * 从磁盘缓存读取配置（不校验 TTL，用于网络故障降级）
     * @param userId
     */
    protected readDiskCache(userId: string, scope?: RemoteProductCacheScope): Promise<ProductConfiguration | undefined>;
    /**
     * 从远端读取配置
     * @param url
     * @param userId
     * @param endpoint 见 {@link CloudProductManager.fetch}
     * @param timeoutMs 单次请求超时；调用方需要共享 operation deadline 时可传剩余预算。
     */
    protected fetchFromRemote(url: string, userId?: string, endpoint?: string, timeoutMs?: number, scope?: RemoteProductCacheScope, cacheScopeHash?: string): Promise<ProductConfiguration>;
    protected fetchFromRemoteOnce(url: string, userId?: string, endpoint?: string, timeoutMs?: number, attemptOptions?: ConfigFetchAttemptOptions, scope?: RemoteProductCacheScope, cacheScopeHash?: string): Promise<ProductConfiguration>;
    /**
     * 统一接收远端配置：gate 通过则落 last-good，不通过则回读已有 last-good。
     *
     * {@link fetchFromRemote} 与 {@link acceptRemoteConfiguration} 必须共用这一个入口，
     * 否则「普通 fetch」与「认证直拉」两条路径的 gate 语义会漂移（issue #59355）。
     *
     * @param data 远端返回的配置
     * @param userId 缓存分片键；缺失时不读写缓存
     */
    protected acceptProductConfiguration(data: ProductConfiguration, userId?: string, scope?: RemoteProductCacheScope, cacheScopeHashOverride?: string): Promise<ProductConfiguration>;
    /**
     * 见 {@link CloudProductManager.acceptRemoteConfiguration}。
     */
    acceptRemoteConfiguration(data: ProductConfiguration, userId?: string, scope?: RemoteProductCacheScope, policyReceipt?: ProductPolicyEnvelopeReceipt): Promise<ProductConfiguration>;
    beginPolicyEnvelopeReceipt(): ProductPolicyEnvelopeReceipt | undefined;
    /**
     * 只有真实网络响应走这里：拆出信封交给请求前绑定的接收方，返回不含信封的产品配置。
     * last-good、合并快照等非网络来源不经过它，不会被当成一次「网络接受」。
     */
    protected takePolicyEnvelope(data: ProductConfiguration, policyReceipt: ProductPolicyEnvelopeReceipt | undefined, sourceUrl?: string): Promise<ProductConfiguration>;
    /**
     * 从 UserinfoProvider 取 userId，失败不抛错（缓存读写是降级能力，不该阻断配置获取）。
     */
    protected resolveUserId(): Promise<string | undefined>;
    /**
     * 写入 L1 内存缓存
     */
    protected updateMemCache(cacheScopeHash: string, data: ProductConfiguration): void;
    /**
     * 将指定用户的产品配置写入本地缓存。
     * 如果该用户已存在缓存，则先移除旧项，再插入新项。
     * 保证缓存队列不超过最大长度 CACHE_MAX，超出则移除最久未使用项（LRU）。
     * @param userId 用户 ID
     * @param data 产品配置数据
     */
    protected updateDiskCache(userId: string, data: ProductConfiguration, scope?: RemoteProductCacheScope): Promise<void>;
    /**
     * 判断远端 payload 是否值得写入 last-good 缓存。
     * 公共层只拦截空 {} / 全空值 payload，不硬编码具体业务字段；产品专属完整性
     * 判定（例如 WorkBuddy 要求模型列表含 auto）由对应子类 override。
     */
    protected isPersistableProductConfiguration(data: ProductConfiguration): boolean;
    /**
     * 清空内存态：L1 内存缓存、当前 configuration、进行中的 retry 标志。
     * 用于退登：保证下次登录走真实 fetch，不被 8 分钟 TTL 的旧数据挡住。
     * 不动磁盘缓存（v2 按 scope 分片，LRU，可作为同作用域下次登录的网络降级兜底）。
     * @param scope 指定清理旧 userId 分片或显式远端作用域；不传（或传空串）则全清。
     */
    reset(scope?: string | RemoteProductCacheScope): void;
    private logReset;
    /** legacy-user 的 owner 摘要：不含 endpoint/url，只用于反查该用户的 L1 分片。 */
    private legacyCacheOwnerHash;
    private trackLegacyMemCacheKey;
    /**
     * 所有 L1 与 singleflight 索引都只使用摘要；不保留账号或请求 identity 原文。
     */
    private resolveCacheScopeHash;
    /** `<scopeHash>|<requestHash>`：同一缓存分片下不同请求目标不合并，reset 可按分片前缀清理。 */
    private buildInFlightKey;
    private clearInFlightForCacheScope;
    private readRemoteFailureAt;
    private markRemoteFailure;
    private clearRemoteFailure;
    protected sleep(ms: number): Promise<void>;
    /**
     * 从错误对象中提取关键诊断信息（message + status + url），避免序列化整个 AxiosError
     * 导致单条日志 200KB+（含 token、response body、socket 等）。
     */
    protected briefError(error: unknown): string;
    /**
     * 避免把敏感信息（登录态 token / API Key）打进日志：
     * - 仅保留白名单头（{@link CloudProductManagerImpl.LOGGABLE_HEADERS}），其余一律丢弃。
     * - authorization / x-api-key 内容非空时统一打 `***` 占位，凭据本体绝不落库。
     */
    protected sanitizeHeadersForLog(headers: Record<string, any>): Record<string, string>;
    protected safeStringify<T extends object>(source: T): string;
}
