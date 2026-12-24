import { Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { AuthenticationManager } from '../../../authentication/lib/common/index.js';
import { ProductManager } from '../../../product/lib/common/index.js';
import { PolicyCheckOptions, SkillUploadPolicySnapshot, UserCheckResp } from './enterprise-skill-upload-policy-types.js';
import { PolicyCacheScheduler, PolicySnapshotSignal } from './policy-cache-owner.js';
type Listener = (snapshot: SkillUploadPolicySnapshot) => void;
interface AccountLike {
    uid?: string;
    enterpriseId?: string;
}
interface AuthSessionSubscription {
    unsubscribe(): void;
}
/**
 * 策略服务：单例提供「企业成员个人 Skill 上传」策略快照与缓存。
 *
 * - 通过 `getPolicy()` 同步消费（短路 → 命中缓存 → fetch）
 * - 通过 `onChanged()` 让 chat-ui 感知策略翻转（本期 chat-ui 不订阅，仅在挂载时拉一次；
 *   webview event 推送通道留给 follow-up change `vscode-skill-upload-policy-real-fetch`）
 * - 通过 `getCachedSnapshot()` + `onSnapshotChanged()` 供 daemon 可订阅读只读缓存；
 *   启动 / 切企业账号 / 策略开关打开时首拉、5min 续期、fail-open 30s 自重试由所有者调度
 * - 监听 `AuthenticationManager.currentSessionSubject`：登录 / 登出 / 账号切换时清缓存
 *
 * 通过注入的 `RestOperations` 调用 `GET {endpoint}{USER_CHECK_PATH}` 获取策略。
 * `Authorization` / `X-User-Id` / `X-Enterprise-Id` / `X-Tenant-Id` 等鉴权 header 由
 * accountService 已注册的 request interceptor 自动注入；`baseURL` 由 `ProductEndpointHttpInterceptor`
 * 自动注入到 `productManager.getEndpoint()`，因此本实现仅传入相对 path 与 timeout。
 *
 * **与 `EnterpriseCustomModelPolicyService` 的差异**：
 * - 不调用 `productManager.sync(true)`：本服务无 filter provider 链路，product configuration 不需要重跑。
 * - 多消费 `max_size_bytes` / `require_review` 字段并透传到 snapshot，由调用方守卫体积。
 */
export declare class EnterpriseSkillUploadPolicyServiceImpl {
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    /** 通过 productManager.getEndpoint() 注入 baseURL；通过 accountService interceptor 注入鉴权 header。 */
    protected readonly restOperations: RestOperations;
    /** 当前缓存的快照（不含 bypass / fail-open，只缓存 fetch 成功 / stale-cache 的结果）。 */
    protected cachedSnapshot?: SkillUploadPolicySnapshot;
    /** 进行中的 fetch promise，避免并发期间多次发请求。 */
    protected pendingFetch?: Promise<SkillUploadPolicySnapshot>;
    /**
     * `pendingFetch` 对应的 ownerKey；账号切换时用于判定是否能复用 in-flight。
     *
     * 不带身份的去重在「A 已发请求 → 切到 B → B 调 getPolicy()」这条路径上会让 B
     * await 到 A 的 user-check 结果，导致 skill 上传策略误放行 / 误拦截。
     * 与 `EnterpriseCustomModelPolicyServiceImpl.pendingFetchOwnerKey` 同款语义，
     * 保持两个 service 的 dedupe 行为一致。
     */
    protected pendingFetchOwnerKey?: string;
    protected readonly listeners: Set<Listener>;
    /** 缓存内容变化通知（不含 `fetchedAt`）；与只在 allowed 翻转时触发的 `listeners` 语义不同。 */
    protected readonly snapshotSignal: PolicySnapshotSignal<SkillUploadPolicySnapshot>;
    protected readonly scheduler: PolicyCacheScheduler;
    protected sessionSub?: AuthSessionSubscription;
    protected productChangeSub?: {
        dispose(): void;
    };
    /** 上一次观察到的策略开关；只在它从关变开时补拉，产品配置高频广播下流量有上界。 */
    protected lastPolicyFeatureEnabled: boolean;
    protected init(): void;
    protected dispose(): void;
    /**
     * 同步读取当前快照，绝不发请求；企业账号尚未拿到本账号策略时返回 undefined。
     * 供 daemon 可订阅读使用，拉取由 `scheduler` 负责。
     */
    getCachedSnapshot(): SkillUploadPolicySnapshot | undefined;
    /**
     * 缓存内容变化通知：写入内容不同的快照、切账号（bypass 结果随之变化）时触发，`fetchedAt` 单独变化不触发。
     * 策略开关变化不经这里，读方另行订阅产品配置变化。
     */
    onSnapshotChanged(listener: () => void): () => void;
    /** 所有缓存写入的唯一入口。 */
    protected setCachedSnapshot(next: SkillUploadPolicySnapshot | undefined): void;
    protected isPolicyFeatureEnabled(): boolean;
    protected shouldFetch(): boolean;
    /** 策略开关从关变开时，企业账号若还没有本账号缓存就补拉一次；其余配置变化不触发拉取。 */
    protected onProductConfigurationChanged(): void;
    getPolicy(options?: PolicyCheckOptions): Promise<SkillUploadPolicySnapshot>;
    onChanged(listener: Listener): () => void;
    /**
     * 守卫入口：委托 `getPolicy()` 决策（bypass / 缓存命中 / fetch / fail-open）；
     * 快照 `allowed=false` 时抛 `SkillUploadPolicyDeniedError(reason)`，由调用方决定是否映射到
     * RPC 错误响应；快照 `allowed=true` 时直接返回快照。
     *
     * **注意**：本方法委托 `getPolicy()`，可能触发后端 fetch（TTL 过期或 `options.forceRefresh`）；
     * 调用方应在异步上下文中容忍最长 `POLICY_FETCH_TIMEOUT_MS`（约 1.5s）。
     */
    assertOperationAllowed(options?: PolicyCheckOptions): Promise<SkillUploadPolicySnapshot>;
    /**
     * 体积校验：基于当前快照的 `max_size_bytes`。
     * - `max_size_bytes <= 0` → 不限，直接通过（负值视为 0，防御后端配置异常）。
     * - `max_size_bytes` 缺省（bypass / fail-open / 后端未下发）→ 回退到 DEFAULT_SKILL_UPLOAD_MAX_SIZE_BYTES。
     * - `actualBytes > max` → 抛 `SkillPackageTooLargeError`。
     *
     * **注意**：本方法委托 `getPolicy()`，可能触发后端 fetch（TTL 过期或 `options.forceRefresh`）；
     * 调用方应在异步上下文中容忍最长 `POLICY_FETCH_TIMEOUT_MS`（约 1.5s）。
     */
    assertWithinSizeLimit(actualBytes: number, options?: PolicyCheckOptions): Promise<void>;
    /**
     * 实际触发 fetch 并写缓存的内部方法。
     * 包含 fail-open 兜底；翻转时仅通知 listener，**不**触发 productManager.sync(true)。
     *
     * 与 `EnterpriseCustomModelPolicyServiceImpl.refresh()` 的差异：
     * - 不调用 `triggerProductSync()`：本服务无 filter provider 链路，product configuration
     *   与 skill 上传按钮的可见性无关；WorkBuddy 渲染侧经 `onSnapshotChanged` 驱动的可订阅读收敛。
     *
     * **stale-write 防御**：sessionSub 切账号时只解除 `pendingFetch` 引用，旧账号 in-flight
     * promise 仍在飞，可能跨过新账号的 fetch 后到。每次 await 边界后重新比对 ownerKey，
     * 不匹配时只把结果返回给原调用者，绝不写 cachedSnapshot / 不 notify。详细推理见
     * `enterprise-custom-model-policy-service.ts` 的 refresh() 注释。
     */
    protected refresh(ownerKey: string): Promise<SkillUploadPolicySnapshot>;
    /**
     * 从企业管理后台拉取 Skill 上传策略。
     *
     * - URL 由 `USER_CHECK_PATH` + 当前 session 的 `enterpriseId` 组装；`baseURL` 由
     *   `ProductEndpointHttpInterceptor` 在 request interceptor 中按 `productManager.getEndpoint()` 注入。
     * - 鉴权 header（`Authorization` / `X-User-Id` / `X-Enterprise-Id` / `X-Tenant-Id`）由
     *   accountService 已注册的 request interceptor 自动注入，本方法不手动设置。
     * - 超时使用 `POLICY_FETCH_TIMEOUT_MS`（1.5s），确保守卫路径上的 best-effort 刷新不会阻塞主流程。
     *
     * 响应格式：后端使用 `{ code, msg, requestId, data: UserCheckResp }` 统一包裹结构；
     * `code === 0` 表示业务成功，非 0 抛错走 stale-cache / fail-open 路径。
     *
     * 兼容性：若 `body.data` 不存在但 `body` 自身满足 `UserCheckResp` 形状（即裸返），
     * 也按裸返解析以兼容旧 mock / 早期联调环境。
     *
     * 错误处理：
     * - HTTP 401 → 抛 `EnterpriseSkillUploadPolicyError('unauthorized', 401, err)`，
     *   `refresh()` 会按 bypass-anonymous 处理（不写缓存、不上报 failOpen）。
     * - 5xx / 网络 / 超时 / JSON schema 校验失败 / `code !== 0` → 抛 `EnterpriseSkillUploadPolicyError(...)`，
     *   `refresh()` 会按 stale-cache（有缓存）/ fail-open（无缓存）处理并上报 telemetry。
     *
     * 同步真接口接入后，需要由 follow-up change `vscode-skill-upload-policy-real-fetch` 补：
     *   - webview event 推送（`webview.postMessage('skill-upload-policy-changed')`）让策略翻转时 chat-ui 主动收敛按钮可见性
     *   - chat-ui 端订阅该 event 并 setState
     */
    protected fetchFromServer(): Promise<UserCheckResp>;
    /**
     * 解析 `restOperations.get` 拿到的响应体。优先按 `{ code, data }` 信封解析；
     * 同时兼容裸返 `UserCheckResp` 的旧路径。
     */
    protected parseUserCheckBody(body: unknown): UserCheckResp;
    protected assertUserCheckShape(value: unknown): UserCheckResp;
    protected computeOwnerKey(account: AccountLike | undefined): string | undefined;
    protected notifyListeners(snapshot: SkillUploadPolicySnapshot): void;
    /**
     * 上报 check 事件。
     * VSCode 阶段使用 Logger 结构化输出，等同于 desktop 的 telemetry channel；
     * 真实接入 EventService 后只需替换这一个方法。
     */
    protected reportCheck(snapshot: SkillUploadPolicySnapshot, durationMs: number): void;
    protected reportFailOpen(err: unknown): void;
    protected reportInvalidMode(snapshot: SkillUploadPolicySnapshot): void;
}
export {};
