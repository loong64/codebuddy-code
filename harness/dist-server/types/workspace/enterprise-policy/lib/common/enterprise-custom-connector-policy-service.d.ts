import { Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { AuthenticationManager } from '../../../authentication/lib/common/index.js';
import { ProductManager } from '../../../product/lib/common/index.js';
import { CustomConnectorPolicyFailMode, CustomConnectorPolicySnapshot, PolicyCheckOptions, PolicySource, UserCheckResp } from './enterprise-custom-connector-policy-types.js';
import { PolicyCacheScheduler, PolicySnapshotSignal } from './policy-cache-owner.js';
import { AccountLike, AuthSessionSubscription, Listener } from './enterprise-custom-connector-policy-runtime.js';
/**
 * 策略服务：单例提供「企业成员新增自定义连接器」策略快照与缓存（issue #82350 / #199076）。
 *
 * - 通过 `getPolicy()` 异步消费（短路 → 命中缓存 → fetch）
 * - 通过 `getCachedSnapshot()` 同步消费（daemon 加载侧门控，永不发 HTTP / 永不抛错）
 * - 通过 `onChanged()` 让消费方感知策略翻转
 * - 监听 `AuthenticationManager.currentSessionSubject`：登录 / 登出 / 账号切换时清缓存并通知 listener
 * - 刷新由消费路径与 `scheduler` 共同驱动：TTL 懒过期、周期续期、失败兜底短 TTL、
 *   启动 / 登录 / 账号切换强刷；服务自身不另设后台定时器
 *
 * 通过注入的 `RestOperations` 调用 `GET {endpoint}{USER_CHECK_PATH}` 获取策略。
 * `Authorization` / `X-User-Id` / `X-Enterprise-Id` / `X-Tenant-Id` 等鉴权 header 由
 * accountService 已注册的 request interceptor 自动注入；`baseURL` 由 `ProductEndpointHttpInterceptor`
 * 自动注入到 `productManager.getEndpoint()`，因此本实现仅传入相对 path 与 timeout。
 *
 * **平台边界**：本文件是共享实现，只依赖 @celljs / authentication / product / HTTP 抽象，
 * **不 import Node fs、Electron 或任何浏览器专有模块**。宿主侧盘上缓存通过三个 protected hook
 * 接入；无状态判定与快照构造集中在同目录 runtime helper，避免本类继续膨胀。
 *
 * **与 `EnterpriseSkillUploadPolicyService` 的差异**：
 * - connector 无 `max_size_bytes` / `require_review` 业务含义，故不提供 `assertWithinSizeLimit`。
 * - 后端默认 mode 为 `disabled`，但 bypass / fail-open 仍按 `allowed:true` 兜底；
 *   issue #199076 起支持 `failMode='closed'` 走 fail-closed（保管控）语义，
 *   但按需求 P2.2 只作用于 `getCachedSnapshot()` 加载侧门控与 `assertOperationAllowed()` 写入守卫，
 *   `getPolicy()` 的 UI 快照仍按原语义返回，策略接口抖动不得隐藏新增连接器入口。
 */
export declare class EnterpriseCustomConnectorPolicyServiceImpl {
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    /** 通过 productManager.getEndpoint() 注入 baseURL；通过 accountService interceptor 注入鉴权 header。 */
    protected readonly restOperations: RestOperations;
    /** 当前缓存的快照（不含 bypass 快照；fetch 成功 / stale-cache / fail-open / fail-closed 会写入）。 */
    protected cachedSnapshot?: CustomConnectorPolicySnapshot;
    /** 进行中的 fetch promise，避免并发期间多次发请求。 */
    protected pendingFetch?: Promise<CustomConnectorPolicySnapshot>;
    /**
     * `pendingFetch` 对应的 ownerKey；账号切换时用于判定是否能复用 in-flight。
     * 与 skill / model service 同款语义，保证账号切换 dedupe 行为一致。
     */
    protected pendingFetchOwnerKey?: string;
    protected readonly listeners: Set<Listener>;
    /** 缓存内容变化通知（不含 `fetchedAt`）；与只在 allowed 翻转时触发的 `listeners` 语义不同。 */
    protected readonly snapshotSignal: PolicySnapshotSignal<CustomConnectorPolicySnapshot>;
    protected readonly scheduler: PolicyCacheScheduler;
    protected sessionSub?: AuthSessionSubscription;
    protected init(): void;
    protected dispose(): void;
    /**
     * 同步读取当前策略快照 —— 供 daemon 加载侧策略门控消费（issue #193252 / #199076）。
     * 同步、永不发 HTTP、永不抛错；缓存缺失时由 scheduleRefresh 在 microtask 上启动后台 fetch。
     * 决策顺序与迁移前一致：bypass → 内存命中 → 盘上 hook → failMode 兜底 → scheduleRefresh。
     * 拉取 / 续期另由 `scheduler` 负责，缓存写入统一走 {@link setCachedSnapshot} 触发 `onSnapshotChanged`。
     */
    getCachedSnapshot(): CustomConnectorPolicySnapshot | undefined;
    /** 缓存内容变化通知：写入内容不同的快照、切账号（bypass 结果随之变化）时触发，`fetchedAt` 单独变化不触发。 */
    onSnapshotChanged(listener: () => void): () => void;
    /** 所有缓存写入的唯一入口。 */
    protected setCachedSnapshot(next: CustomConnectorPolicySnapshot | undefined): void;
    getPolicy(options?: PolicyCheckOptions): Promise<CustomConnectorPolicySnapshot>;
    /**
     * 在 microtask 上调度一次 forceRefresh 后台 fetch；in-flight 按 ownerKey 去重；**永不抛错**。
     * forceRefresh 保证盘命中写入 stale-cache 后仍会真正发请求；microtask 边界规避 sync↔HTTP 死锁。
     *
     * 供 daemon 加载侧门控在 {@link getCachedSnapshot} 返回 undefined 时触发，
     * 让策略在后台就绪；fetch 结果经 `onChanged → mcpManager.refresh()` 传播到加载侧。
     */
    scheduleRefresh(): void;
    onChanged(listener: Listener): () => void;
    /** 按 source 返回内存缓存 TTL；纯判定委托 runtime helper。 */
    protected getCacheTtlMs(source: PolicySource): number;
    /** 快照是否已超过对应 TTL；纯判定委托 runtime helper，并保留 getCacheTtlMs 动态分派。 */
    protected isSnapshotExpired(snapshot: CustomConnectorPolicySnapshot): boolean;
    /** 从 productFeaturesConfig 读取 failMode；配置读取异常按 open 兜底并保留原日志。 */
    protected getFailMode(): CustomConnectorPolicyFailMode;
    /**
     * 按 failMode 收敛非可信快照；远程 / bypass 快照原样保留。
     * 仅供加载侧门控（getCachedSnapshot）与写入守卫（assertOperationAllowed）调用，
     * `getPolicy()` 的 UI 快照不经此处（#199076 P2.2）。
     */
    protected applyFailMode(snapshot: CustomConnectorPolicySnapshot): CustomConnectorPolicySnapshot;
    /**
     * 账号变化通知载荷：bypass 直接放行；企业账号在拿到可信远端结论前按 failMode 收敛。
     * 只用于 notifyListeners 的入参，不写 cachedSnapshot；消费方以 getCachedSnapshot() 为准。
     */
    protected createOwnerChangeSnapshot(account: AccountLike | undefined): CustomConnectorPolicySnapshot;
    /** 宿主盘上快照读取钩子（默认无盘实现）；共享 service 不引入宿主盘 IO。 */
    protected readPersistedSnapshot(ownerKey: string): CustomConnectorPolicySnapshot | undefined;
    /** 远端 fetch 成功后的盘上持久化钩子（默认空）；宿主 override 时须 fire-and-forget 并自行 catch。 */
    protected persistSnapshot(snapshot: CustomConnectorPolicySnapshot): void;
    /** 账号切换时清理上一个 ownerKey 盘上项的钩子（默认空）。 */
    protected clearPersistedSnapshot(ownerKey: string): void;
    /**
     * 守卫入口：委托 `getPolicy()` 决策（bypass / 缓存命中 / fetch / fail-open），再按 failMode 收紧。
     * 快照 `allowed=false` 时抛 `CustomConnectorPolicyDeniedError(reason)`，由调用方决定是否映射到
     * RPC 错误响应；快照 `allowed=true` 时直接返回快照。
     * 写入侧在 closed 形态下拿不到可信远端结论即拒绝；UI 侧 `getPolicy()` 不受影响（#199076 P2.2）。
     */
    assertOperationAllowed(options?: PolicyCheckOptions): Promise<CustomConnectorPolicySnapshot>;
    /**
     * 实际触发 fetch 并写缓存的内部方法。包含 fail-open / stale-cache 兜底；翻转时仅通知 listener。
     * 这里写的是 UI 与门控共用的原始快照，failMode 由各消费面自行决定，不在缓存层统一收敛。
     * **stale-write 防御**：await 边界后重新比对 ownerKey，不匹配时只把结果返回给原调用者，
     * 绝不写 cachedSnapshot / 不 notify / 不写盘。
     */
    protected refresh(ownerKey: string): Promise<CustomConnectorPolicySnapshot>;
    /**
     * 从企业管理后台拉取自定义连接器策略。URL / 鉴权 header 由拦截器注入；
     * 响应格式兼容 `{ code, msg, requestId, data }` 信封与裸返 `UserCheckResp`。
     */
    protected fetchFromServer(): Promise<UserCheckResp>;
    /** 解析响应体；assertShape 回调保留子类 override `assertUserCheckShape` 的行为。 */
    protected parseUserCheckBody(body: unknown): UserCheckResp;
    /** 校验 user-check body 的强契约字段；纯校验委托 runtime helper。 */
    protected assertUserCheckShape(value: unknown): UserCheckResp;
    /** 计算账号维度的缓存 ownerKey；纯计算委托 runtime helper。 */
    protected computeOwnerKey(account: AccountLike | undefined): string | undefined;
    protected notifyListeners(snapshot: CustomConnectorPolicySnapshot): void;
    /** 上报 check 事件；使用 Logger 结构化输出，等同 telemetry channel。 */
    protected reportCheck(snapshot: CustomConnectorPolicySnapshot, durationMs: number): void;
    /** 上报 fail-open 兜底事件；结构化文案由 runtime helper 生成。 */
    protected reportFailOpen(err: unknown): void;
    /** 上报 INVALID_MODE 事件；结构化文案由 runtime helper 生成。 */
    protected reportInvalidMode(snapshot: CustomConnectorPolicySnapshot): void;
}
