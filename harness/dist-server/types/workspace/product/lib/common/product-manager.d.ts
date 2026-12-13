import { Deferred, Emitter, Provider } from '@celljs/core';
import { LocalStorage } from '../../../runtime/lib/common/index.js';
import { BehaviorSubject } from 'rxjs';
import { ProductConfigurationContext, ProductManager, ProductMerger, type ProductPrewarmActivationGate as IProductPrewarmActivationGate, ProductProvider } from './product-protocol.js';
import { ProductConfiguration, Skill } from './types/index.js';
export declare const INLINE_COMPLETION_MODEL_KEY = "inlineCompletionModel";
export declare const PRODUCT_KEY = "product";
declare enum DataLevel {
    none = 0,
    cache = 1,
    server = 2
}
/**
 * Deep-overlay an execution-scoped `Partial<ProductConfiguration>` onto the process
 * baseline: plain objects (e.g. `productFeatures`) merge key-by-key so a partial
 * override like `{ productFeatures: { ImageGen: true } }` keeps sibling features,
 * while arrays and scalars from the overlay replace the base wholesale. Only the
 * object spine the overlay touches is cloned — untouched subtrees are shared by
 * reference, so the base configuration is never mutated. Thin wrapper over the
 * shared `ObjectUtils.merge` (identical semantics); kept as the tested seam.
 */
export declare function deepOverlayProductConfiguration(base: ProductConfiguration, overlay: Partial<ProductConfiguration>): ProductConfiguration;
/**
 * 根据 productFeatures 过滤配置（原地修改，可重复调用）。
 * ProductManager 每次同步后调用；按查询叠加 Product 的宿主（Agent CLI 服务模式）叠加后同样调用。
 */
export declare function applyProductFeatureFilters(config: ProductConfiguration): void;
/**
 * 按 disabledBuiltinSkills 清单过滤内置 skill（基于 SKILL.md 所在目录名匹配）。
 * 仅过滤 source=bundled 的内置 skill，避免误伤用户/项目目录下同名 skill。
 * Agent CLI 服务模式在会话级扫描到的技能上同样调用。
 */
export declare function filterDisabledBuiltinSkills(skills: Skill[], disabledBuiltinSkills: readonly string[] | undefined): Skill[];
export declare class ProductManagerImpl implements ProductManager {
    protected readonly executionConfiguration?: ProductConfigurationContext;
    /** Versioned Product snapshots isolate schema changes; unversioned callers retain the legacy key. */
    static readonly cacheKeyPrefix = "CodeBuddy-Product-Cache";
    static envCacheKey: string;
    private static readonly PRODUCT_VERSION_ENV_KEY;
    /**
     * 计算实际使用的 cache key。
     * 注入版本号 → `CodeBuddy-Product-Cache:<version>`（版本隔离）。
     * 未注入 → `CodeBuddy-Product-Cache`（兼容老的全局共享 key）。
     */
    static getCacheKey(): string;
    protected readonly productProviderProvider: Provider<ProductProvider>;
    protected readonly productMerger: ProductMerger;
    protected readonly localStorage: LocalStorage;
    /**
     * Prewarm 激活门（可选）。宿主（如 agent-cli）在支持 prewarm 的产品下
     * 用多 id 单例绑定把自己的 PrewarmStateService 同时暴露为本 Gate；未绑定
     * 时（普通冷启动 / 单测）为 undefined，走冷启动等价路径。
     *
     * standby 期 `@PostConstruct init()` 完全短路：**不 loadFromCache、不 sync**，
     * 通过 `onActivated` 注册"激活后跑一遍 doInit()"。activate 落定（env 已 merge、
     * argv 已剔除 --prewarm）时由宿主 `markActivated()` 点火，doInit 用真实 env
     * 走完 loadFromCache + sync 的**冷启动等价链**——与普通冷启动语义完全一致。
     */
    protected readonly prewarmActivationGate?: IProductPrewarmActivationGate;
    protected readonly onDidChangeEmitter: Emitter<void>;
    readonly onDidChange: import("@celljs/core").Event<void>;
    protected _configuration: ProductConfiguration;
    private readonly modelDiagnostics;
    /** 不含 volatile provider 输出的稳定配置，用于持久化缓存 */
    protected _stableConfiguration: ProductConfiguration | undefined;
    /**
     * A complete, externally resolved Product snapshot. Once supplied, this
     * process must not re-merge bootstrap/cloud providers over it: those
     * providers can only reconstruct the stale launch-time view that the host
     * is explicitly replacing. Runtime-only providers are still replayed.
     */
    protected authoritativeConfiguration: ProductConfiguration | undefined;
    static MAX_CACHE_TTL: number;
    protected lastSyncTime: number;
    protected currentEndpoint: string;
    protected currentConfiguration: ProductConfiguration;
    /** 追踪上次的 config.url，用于检测变更 */
    protected previousConfigUrl: string | undefined;
    readonly configuration: BehaviorSubject<ProductConfiguration | undefined>;
    /**
     * 串行化完整同步与运行时易变层重放，避免两类投影交错写回配置。
     */
    protected operationTail: Promise<void>;
    /** 当前完整同步 singleflight；重叠调用共享同一个 Promise。 */
    protected fullSyncInFlight: Promise<void> | undefined;
    /**
     * provider 已开始后到达的同步请求会推进版本，并合并为一次 trailing pass，
     * 避免吞掉晚到的认证、模型或 cwd 状态变化。
     */
    protected fullSyncRequestVersion: number;
    /** `force=true` 会保持到下一轮完整同步消费。 */
    protected fullSyncForceRequested: boolean;
    protected dataLevel: DataLevel;
    /** 远端配置已终态的一轮同步已提交的信号；resolve 幂等，见 {@link waitRemoteConfigurationSettled}。 */
    protected readonly remoteConfigurationSettledDeferred: Deferred<void>;
    /** proxy get 拦截器的节流+防抖相关状态 */
    protected static readonly PROXY_SYNC_THROTTLE_MS = 2000;
    protected proxySyncThrottleTimer: ReturnType<typeof setTimeout> | undefined;
    protected lastProxySyncTime: number;
    private disposed;
    private cacheLoadInFlight;
    dispose(): Promise<void>;
    protected init(): void;
    /**
     * 冷启动/激活等价初始化：loadFromCache + fire-and-forget sync。
     *
     * 这**就是原来 `init()` 的完整逻辑**——把它抽出来是为了让 prewarm activate
     * 后能"跑一遍"，activate 路径与普通冷启动完全一致（没有任何差异）。consumers
     * 通过 `configurationSubject` / `onDidChange` 订阅，不需要 caller await sync。
     */
    protected doInit(): void;
    private logModelProjection;
    /** Restore a complete disk snapshot; host-resolved configuration always takes precedence. */
    protected loadFromCache(): void;
    /** Async fallback has the same commit boundary and must not overwrite a newer sync. */
    private loadFromCacheAsync;
    /** Publish endpoint and models together, before BehaviorSubject synchronously notifies consumers. */
    private restoreCachedSnapshot;
    /** Persist stable configuration only; volatile overrides must not survive a restart. */
    protected saveToCache(): Promise<void>;
    getEndpoint(): string;
    getCurrentConfiguration(): ProductConfiguration | undefined;
    /**
     * 判断当前是否运行在预发环境。
     * 条件：当前 endpoint 与 currentConfiguration.stagingEndpoint 完全相等。
     * 未解析到 stagingEndpoint 时返回 false。
     */
    isStagingEnv(): boolean;
    /**
     * 供 proxy get 拦截器使用的节流版 sync
     * - 节流：第一次调用立即执行,2s内的后续调用被合并
     * - 防抖：窗口期内的最后一次调用会在窗口结束后执行
     */
    protected throttledSyncForProxy(): void;
    /** 等待「远端配置已终态的一轮同步」提交；语义见 ProductManager 接口注释。 */
    waitRemoteConfigurationSettled(): Promise<void>;
    /**
     * 同步产品配置
     * @param force 是否强制同步(跳过缓存)
     */
    sync(force?: boolean): Promise<void>;
    replaceConfiguration(configuration: ProductConfiguration): Promise<void>;
    private enqueueOperation;
    private clearFullSyncInFlight;
    /**
     * Rebuild only the runtime-only Product layer.
     *
     * Plugin, CLI-option and SDK-initialize providers are volatile: their
     * output belongs to the current process/request and must not be persisted.
     * Replaying them from the last stable baseline both removes stale plugin
     * entries and preserves the original provider order, without entering the
     * Cloud/Models provider chain.
     *
     * Inside a query, get() is its fixed execution snapshot, so callbacks must
     * not rebuild process-wide Product from that user's context. Outside the
     * query, host defaults do not disable refresh: selectProductProviders keeps
     * runtime providers for both full sync and this volatile-only replay.
     */
    syncVolatileProviders(force?: boolean): Promise<void>;
    protected doSyncVolatileProviders(force?: boolean, replaceStableEndpoint?: boolean): Promise<void>;
    protected doSync(force?: boolean): Promise<void>;
    /**
     * An exact host-projected snapshot replaces the normal authority chain.
     * Explicit runtime providers still run in their original relative order.
     */
    protected selectProductProviders(providers: ProductProvider[]): ProductProvider[];
    waitConfiguration(waitSync?: boolean): Promise<ProductConfiguration>;
    /**
     * 深克隆产品配置，用于在 doSync 入口将 _stableConfiguration 作为本轮合并 base 时
     * 避免 provider 链直接修改上一轮稳定快照。
     *
     * ProductConfiguration 是已知的 JSON 可序列化结构（types/product.ts），使用
     * JSON 往返足够；如未来引入非可序列化字段（Date / Map / Set 等）需要替换实现。
     */
    protected cloneConfiguration(config: ProductConfiguration): ProductConfiguration;
    /**
     * 根据 productFeatures 过滤配置
     * 将配置过滤逻辑集中在此处，确保所有消费配置的地方都能获得一致的结果
     */
    protected applyProductFeatureFilters(config: ProductConfiguration): void;
}
export {};
