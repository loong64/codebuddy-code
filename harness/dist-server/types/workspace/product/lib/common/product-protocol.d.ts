import { Event } from '@celljs/core';
import { BehaviorSubject } from 'rxjs';
import type { RemoteProductCacheScope } from './remote-product-cache-contract.js';
import type { RemoteProductDisplayRecord } from './remote-product-cache-store.js';
import { ProductConfiguration } from './types/index.js';
export * from './types/index.js';
export declare const PRODUCT_CONFIGURATION_CACHE_TIMEOUT: number;
/** Internal Axios metadata for requests that produce Product configuration; never an HTTP header. */
export declare const PRODUCT_CONFIGURATION_REQUEST_KEY = "__codebuddyProductConfigurationRequest";
export interface ProductConfigurationRequest {
    [PRODUCT_CONFIGURATION_REQUEST_KEY]?: true;
}
/**
 * Merge 元数据 key（不可序列化整体替换 hint）。
 *
 * provider（如 CustomProductConfigProvider）用它声明本次输出中哪些顶层字段在 merge 时
 * 走"整体替换"而非递归合并，并具有跨 provider 粘性：上游声明后，后续 provider
 * （如 CloudProductProvider）对该字段的输出会被忽略，避免把官方值塞回定制配置
 * 。
 *
 * 用 Symbol 作为 key 而非普通字符串（`__replacePaths`）的原因：
 * - JSON.stringify / 磁盘缓存不会序列化 Symbol 键 → merge hint 永不进入 stable configuration
 *   与持久化缓存；
 * - Object.keys / for-in 不可见 → 消费方遍历不会碰到元字段；
 * - `ProductManagerImpl.cloneConfiguration` 的 JSON 往返天然丢弃 hint → 下一轮 sync
 *   从稳定基线重建时锁自然失效，不会跨轮污染。
 *
 * 生命周期由 ProductManagerImpl 控制：在进入 ENV(20000) 及更高优先级 provider 之前
 * 从 ctx.current 上删除，保证受控宿主注入（ACC_PRODUCT_CONFIG_V3 等）仍可权威覆盖。
 */
export declare const REPLACE_PATHS: unique symbol;
export declare namespace ProductProviderPriority {
    const CLIENT = 5000;
    const CLIENT_SETTINGS_ENDPOINT = 6000;
    /**
     * 外置客户配置（customization.json）优先级：
     * - 高于内嵌 product.json(5000)、settings endpoint(6000)、product.<env>.json(6005)；
     * - 低于 Cloud(10000)——但 CloudProductProvider 返回时删除 endpoint 字段，不覆盖；
     * - 低于 ENV(20000)——ACC_PRODUCT_CONFIG_PATH/V3 受控宿主注入仍可覆盖。
     * 作为 endpoint modifier，Cloud 会等本 provider 完成后再请求 /v3/config，保证用客户 endpoint。
     */
    const CUSTOM = 7000;
    const CLOUD_PRE = 9999;
    const CLOUD = 10000;
    const MODELS = 100100;
    const AGENTS = 100200;
    const AGENT_MODEL_RESOLVER = 100300;
    const CLIENT_SETTINGS = 11000;
    const WORKSPACE = 15000;
    const MODEL_SETTINGS = 18000;
    const ENV = 20000;
    const OPTIONS = 21000;
    const MODEL_CHECK = 24000;
    const DEFAULT = 25000;
}
/** 本轮远端配置是否已到终态，见 {@link ProductProviderContext.remoteConfigurationDecision}。 */
export type RemoteConfigurationDecision = 'final' | 'await-login';
export interface ProductProviderContext {
    /** 是否强制更新，不使用任何缓存 */
    force: boolean;
    current: ProductConfiguration;
    /**
     * 本轮对「远端配置」的终态裁决：
     * - `final`：本进程内远端配置不会再变——真实发起过 /v3/config 请求（成功/失败都算），
     *   或判定远端配置被明确禁用（env 关闭 / 缺 endpoint / 非登录态的静态禁用）；
     * - `await-login`：本轮禁用源于凭据不可用，登录后还会补一轮，不能算终态。
     *
     * 未声明按 `await-login` 处理：漏标只会让握手多等（2s 兜底），不会把「还会翻转」的
     * 一轮误判成终态、让握手在登录前答内置目录（#180878 / #179150）。
     * 供 {@link ProductManager.waitRemoteConfigurationSettled} 判定放行时机。
     */
    remoteConfigurationDecision?: RemoteConfigurationDecision;
}
export declare const ProductConfigBasePath: unique symbol;
/** Optional execution-local, already resolved configuration supplied by a host. */
export declare const ProductConfigurationContext: unique symbol;
export interface ProductConfigurationContext {
    get(): ProductConfiguration | undefined;
    /** Explicit host baseline; bypass bundled/cloud authority providers and their cache. */
    readonly defaults?: ProductConfiguration;
    /** Allow this host's query-isolated tracing runtime to resolve enterprise-managed OTEL. */
    readonly allowManagedOtel?: boolean;
    /** Execute a shared provider transaction in the bootstrap context. */
    runOutside?<A>(operation: () => A): A;
}
export declare const ProductProvider: unique symbol;
/**
 * Host-owned policy for project-level `models.json`.
 *
 * A host that runs with an authority-projected Product snapshot can reduce
 * project model definitions to catalog selectors. Direct CLI consumers keep
 * the historical unrestricted behavior when this optional policy is absent.
 */
export declare const ProjectCustomModelsPolicy: unique symbol;
export type ProjectCustomModelsMode = 'unrestricted' | 'catalog-selectors-only';
export interface ProjectCustomModelsPolicy {
    getMode(): ProjectCustomModelsMode;
}
export interface ProductProvider {
    priority: number;
    /**
     * Authority providers build the trusted Product snapshot. Runtime
     * providers add cwd/user/plugin/CLI projections after that snapshot.
     * Unspecified providers remain authority-scoped for compatibility.
     * Providers that augment an explicit host baseline must opt into 'runtime'.
     */
    scope?: 'authority' | 'runtime';
    /**
     * Marks an exact host-projected Product snapshot. When present, it replaces
     * all other authority providers while explicit runtime providers still run.
     */
    resolvedAuthority?: boolean;
    /**
     * 标记该 Provider 的输出是否为"易变的"（依赖当前调用的上下文，如 CLI 参数）。
     * volatile Provider 的输出不会被持久化到磁盘缓存，防止上一次调用的
     * 临时配置（如 --system-prompt）污染下一次调用。
     */
    volatile?: boolean;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
}
/**
 * Prewarm 激活门（可选依赖，中立抽象；`@genie/product` 私有版）。
 *
 * 由宿主（如 agent-cli）在支持 prewarm 的产品下**可选**绑定：把自己的
 * prewarm 状态服务适配到这里，让 `@genie/product` 无需反向依赖下游即可
 * 在待命→激活切换时被回调。未绑定（普通产品 / 单测）时按 `@Optional()`
 * 注入为 undefined，`ProductManagerImpl.init()` 退化为"非 prewarm 冷启动"
 * 正常路径。
 *
 * 语义与 agent-cli PrewarmStateService 的 onActivated 契约一致：handler
 * 必须是非阻塞点火，activate 落定后按注册顺序 fire。
 *
 * 独立 Symbol 而不是复用 `@genie/authentication` 里同名 Gate，是因为
 * `@genie/authentication` 反向依赖 `@genie/product`，`@genie/product` 若
 * 引入 authentication 会形成循环依赖。宿主侧同一 `PrewarmStateServiceImpl`
 * 用**多 id 单例绑定**把自己同时暴露为
 * `PrewarmActivationGate`（authentication）与 `ProductPrewarmActivationGate`
 * （product），保证两个 Gate 语义一致、同一时刻点火。
 */
export declare const ProductPrewarmActivationGate: unique symbol;
export interface ProductPrewarmActivationGate {
    /**
     * 当前是否处于预热待命态。绑定实现内部判据（如 agent-cli 侧 `PrewarmStateServiceImpl`
     * 综合 activated latch 与 `--prewarm` argv 兜底）；上游包无需自己读 argv。
     */
    isStandby(): boolean;
    /** 注册"激活后"回调；activate 落定时（env 已 merge）由宿主点火。 */
    onActivated(handler: () => void): void;
}
export declare const ProductManager: unique symbol;
export interface ProductManager {
    readonly configuration: BehaviorSubject<ProductConfiguration | undefined>;
    readonly onDidChange: Event<void>;
    /** 获取当前 endpoint（多个 provider 获取过程中的瞬时配置 ） */
    getEndpoint(): string;
    /** 获取当前配置（多个 provider 获取过程中的瞬时配置 ） */
    getCurrentConfiguration(): ProductConfiguration | undefined;
    /**
     * 判断当前是否运行在预发或官方测试环境。
     * 当前 endpoint 命中官方测试/预发域名，或与当前配置中的 stagingEndpoint 相等时返回 true。
     */
    isStagingEnv(): boolean;
    /** 获取执行快照或合并后的最终配置；等待期间进程配置源关闭时拒绝，不继续挂起。 */
    waitConfiguration(waitSync?: boolean): Promise<ProductConfiguration>;
    /**
     * 等待「远端配置已终态的一轮完整同步」提交。
     *
     * 与 `waitConfiguration(true)` 的区别：后者会等排队中的补跑轮，而握手只关心云端目录
     * 是否已进入已提交配置。配置与上一轮相同时同样 resolve（`isChanged=false` 不触发
     * onDidChange，但结果已合入该轮）。一次性、进程级：第一次终态提交后永久 resolve，
     * 从不重置，dispose 时既不 resolve 也不 reject。永不 reject，调用方自备超时兜底。
     */
    waitRemoteConfigurationSettled(): Promise<void>;
    /**
     * 刷新完整 Product 配置。
     *
     * 同一实例的重叠调用共享一条 singleflight；provider 执行期间到达的新请求
     * 合并为至多一次 trailing pass。运行时易变层重放仍与完整同步共用提交队列。
     */
    sync(force?: boolean): Promise<void>;
    /**
     * Replace the stable Product baseline with an already-resolved snapshot.
     * Runtime-only providers are replayed on top of the replacement inside the
     * same serialized Product transaction.
     */
    replaceConfiguration?(configuration: ProductConfiguration): Promise<void>;
    /**
     * 仅重建运行时易变层。
     *
     * 以最近一次完整同步产生的稳定配置为基线，只执行 `volatile` provider；
     * 不触发 Cloud / Models 等稳定 provider，也不把本次结果写入持久化缓存。
     * 与 `sync()` 共用同一串行队列，避免两类投影交错提交。
     */
    syncVolatileProviders(force?: boolean): Promise<void>;
}
export declare const ProductMerger: unique symbol;
export interface ProductMerger {
    merge(...products: ProductConfiguration[]): Promise<ProductConfiguration>;
}
export declare const ProductMergeStrategy: unique symbol;
export interface ProductMergeStrategy {
    merge(source: ProductConfiguration, target: ProductConfiguration): Promise<ProductConfiguration>;
    support(target: ProductConfiguration): Promise<boolean>;
}
/** `/v3/config` 响应顶层的签名策略信封字段；它不是产品配置，不进入任何产品缓存。 */
export declare const PRODUCT_POLICY_ENVELOPE_FIELD = "policyEnvelope";
/**
 * 专享版 daemon 注入的签名信封接收方。只有这里能看到真实网络响应里的信封；
 * 未注入时信封照样从产品配置里剥掉，产品链路其余行为不变。
 */
export declare const ProductPolicyEnvelopeSink: unique symbol;
export interface ProductPolicyEnvelopeSink {
    /** 在发出请求**之前**调用，绑定发请求时的账号与代次；匿名时返回 undefined。 */
    begin(): ProductPolicyEnvelopeReceipt | undefined;
}
export interface ProductPolicyEnvelopeReceipt {
    /** 处理本次响应里的信封；缺字段时 `envelope` 为 undefined。不抛错。 */
    receive(envelope: unknown, sourceUrl?: string): Promise<void>;
}
/** 从原始响应里拆出信封，返回不含信封的产品配置（不修改入参）。 */
export declare function splitProductPolicyEnvelope(data: ProductConfiguration): {
    product: ProductConfiguration;
    envelope: unknown;
};
export declare const CloudProductManager: unique symbol;
export interface CloudProductManager {
    configuration: ProductConfiguration | undefined;
    /**
     * 在认证直拉发出请求**之前**调用，绑定发请求时的账号；返回值随原始响应交给
     * {@link acceptRemoteConfiguration}。未注入 {@link ProductPolicyEnvelopeSink} 时为 undefined。
     */
    beginPolicyEnvelopeReceipt(): ProductPolicyEnvelopeReceipt | undefined;
    /**
     * @param url 远端配置接口地址
     * @param endpoint 本次 sync 中已合并的最终 endpoint（`ctx.current.endpoint`）。
     * 调用方应显式传入，避免读取 `ProductManager.getEndpoint()` 这个「本轮 sync 跑完后才
     * 一次性提交」的共享字段而拿到上一轮的旧值（见 product-manager.ts 的 IOA 401 竞态注释）。
     * 不传时回退到 `ProductManager.getEndpoint()`（用于重试等无 ctx 场景）。
     */
    fetch(url: string, endpoint?: string, scope?: RemoteProductCacheScope): Promise<ProductConfiguration>;
    /**
     * 读取 last-good；显式 scope 只读对应 L1/v2 L2，旧调用继续按 userId 读取 L1/v2 L2。
     * Legacy L2 仅在作用域可由 payload 完整证明时迁移为 v2 后返回。
     * 不请求网络、不启动重试、不写缓存。
     */
    getLastGoodConfiguration(userId: string, scope?: RemoteProductCacheScope): Promise<ProductConfiguration | undefined>;
    /**
     * 弱网首屏降级展示：返回同 scope 的磁盘记录及其 `storedAt`；无法迁移但能证明来源 scope 的
     * v1 记录以 `legacy-unproven` 返回。只读磁盘，不请求网络、不迁移、不写缓存，读失败按未命中。
     * 调用方只能把结果当 degraded 数据展示，不能视为远端已确认。
     */
    getDisplayConfiguration(userId: string, scope: RemoteProductCacheScope): Promise<RemoteProductDisplayRecord | undefined>;
    /**
     * 接收「不经过 {@link fetch} 的外部远端结果」，复用与 `fetch()` 完全相同的 last-good gate、
     * L1/L2 写入与无效回读逻辑。
     *
     * 存在原因（issue #59355）：Desktop 的 `WorkbuddyAuthProductCoordinator` 需要带 Authorization
     * 头直拉 `/v3/config`（私有化服务器不认证只返回精简数据，见 #65281），这条主路径绕过了
     * `CloudProductManager`，导致完整 `models` 从不写进缓存、后续精简响应又被当成有效云控结果。
     * 让直拉成功后把 payload 交回这里，是接通现有缓存而非新建缓存体系。
     *
     * @param data 远端返回的原始配置（HTTP 200 的 body data）
     * @param userId 调用方已知的用户 ID。**认证直拉必须显式传入**（如 `session.account.uid`）：
     * 该路径发生在刚登录期间，`UserinfoProvider` 往往尚未就绪，不传会导致有效配置无法落盘、
     * last-good 形同虚设。不传时才回落到 `UserinfoProvider`。
     * @param scope 显式远端缓存作用域；认证直拉与 last-good 读写必须落在同一分片。
     * @param policyReceipt 请求前由 {@link beginPolicyEnvelopeReceipt} 取得；信封在产品有效性判断前拆出交给它。
     * @returns gate 通过则返回 `data` 本身；不通过且存在 last-good 则返回 last-good；否则返回 `data`
     */
    acceptRemoteConfiguration(data: ProductConfiguration, userId?: string, scope?: RemoteProductCacheScope, policyReceipt?: ProductPolicyEnvelopeReceipt): Promise<ProductConfiguration>;
    /**
     * 清空内存态（L1 内存缓存、当前 configuration、进行中的 retry 标志）。
     * 主要用于退登场景：保证下次登录立即真实 fetch，不会命中残留的 8 分钟 TTL 内存缓存。
     * 不清磁盘缓存（v2 按 scope 分片，可作为同作用域下次登录的网络故障降级）。
     * @param scope 指定清理旧 userId 分片或显式远端作用域；不传则全清。
     */
    reset(scope?: string | RemoteProductCacheScope): void;
}
