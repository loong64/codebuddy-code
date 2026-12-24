import { Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { AuthenticationManager } from '../../../authentication/lib/common/index.js';
import { ProductManager } from '../../../product/lib/common/index.js';
import { MemberCustomModelPolicySnapshot, PolicyCheckOptions, UserCheckResp } from './enterprise-custom-model-policy-types.js';
type Listener = (snapshot: MemberCustomModelPolicySnapshot) => void;
interface AccountLike {
    uid?: string;
    enterpriseId?: string;
}
interface AuthSessionSubscription {
    unsubscribe(): void;
}
/**
 * 策略服务：单例提供「企业成员个人自定义模型」策略快照与缓存。
 *
 * - 通过 `getPolicy()` 同步消费（短路 → 命中缓存 → fetch）
 * - 通过 `onChanged()` 让 filter provider 感知策略翻转，触发 `productManager.sync(true)`
 * - 监听 `AuthenticationManager.currentSessionSubject`：登录 / 登出 / 账号切换时清缓存
 *
 * 通过注入的 `RestOperations` 调用 `GET {endpoint}{USER_CHECK_PATH}` 获取策略。
 * `Authorization` / `X-User-Id` / `X-Enterprise-Id` / `X-Tenant-Id` 等鉴权 header 由
 * accountService 已注册的 request interceptor 自动注入；`baseURL` 由 `ProductEndpointHttpInterceptor`
 * 自动注入到 `productManager.getEndpoint()`，因此本实现仅传入相对 path 与 timeout。
 */
export declare class EnterpriseCustomModelPolicyServiceImpl {
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    /** 通过 productManager.getEndpoint() 注入 baseURL；通过 accountService interceptor 注入鉴权 header。 */
    protected readonly restOperations: RestOperations;
    /** 当前缓存的快照（不含 bypass / fail-open，只缓存 fetch 成功 / stale-cache 的结果）。 */
    protected cachedSnapshot?: MemberCustomModelPolicySnapshot;
    /** 进行中的 fetch promise，避免并发期间多次发请求。 */
    protected pendingFetch?: Promise<MemberCustomModelPolicySnapshot>;
    /**
     * `pendingFetch` 对应的 ownerKey；账号切换时用于判定是否能复用 in-flight。
     *
     * 不带身份的去重在「A 已发请求 → 切到 B → B 调 getPolicy()」这条路径上会让 B
     * await 到 A 的 user-check 结果，导致企业策略误放行 / 误拦截。所有 dedupe 路径
     * （getPolicy / scheduleRefresh / 子类的 background refresh）都必须比对 ownerKey。
     *
     * 注意：旧 in-flight promise 不主动取消（fetch 不可中断），让它自然 resolve；
     * `refresh()` 写 `cachedSnapshot` 时本来就带 ownerKey，B 的后续读取通过 ownerKey
     * 比对会按 cache miss 处理，结果不会污染 B。
     */
    protected pendingFetchOwnerKey?: string;
    protected readonly listeners: Set<Listener>;
    /** 缓存内容变化监听（不含 `fetchedAt`）；与只在 allowed 翻转时触发的 `listeners` 语义不同。 */
    protected readonly snapshotListeners: Set<() => void>;
    protected sessionSub?: AuthSessionSubscription;
    protected productChangeSub?: {
        dispose(): void;
    };
    /** 上一次观察到的企业策略 feature 开关；只在它从关变开时补拉，保证产品配置高频广播下流量有上界。 */
    protected lastPolicyFeatureEnabled: boolean;
    /**
     * fail-open 自重试句柄。缓存只读的消费方（如 daemon 可订阅读）不会再懒触发 `getPolicy()`，
     * 由所有者在写入 fail-open 后自行在短 TTL 到期时重试，避免后端恢复后仍长期放行。
     */
    protected failOpenRetryTimer?: ReturnType<typeof setTimeout>;
    /**
     * 后台定时刷新句柄。
     *
     * 设计动机：5min TTL 是「懒过期」——只有有人主动调 `getPolicy()` 才会发现过期。
     * 在「用户停留在统一对话页面、不切换对话也不打开设置」的常态使用下，没有任何
     * 路径会触发 `getPolicy()`，导致企业管理员变更后策略在端上数小时都不更新。
     * 后台定时器主动驱动一次 `getPolicy({ forceRefresh: true })`，借助 service
     * 现成的翻转检测 + `productManager.sync(true)` 联动，把新策略推到所有消费方。
     *
     * 仅在 `cachedSnapshot.source === 'remote'` 时定时刷新，理由：
     *  - bypass-* 路径根本没缓存，定时器无意义；
     *  - fail-open 路径已经有 30s 短 TTL 自我恢复，再叠加 5min 定时刷新会拖慢恢复节奏；
     *  - stale-cache 路径表示后端持续异常，让懒过期路径自然重试，避免定时器和
     *    fail-open 撞车造成 sync(true) 风暴。
     */
    protected refreshTimer?: ReturnType<typeof setInterval>;
    protected init(): void;
    protected dispose(): void;
    /**
     * 启动后台定时刷新。子类（如 desktop 端）可以 override 调整周期或禁用。
     *
     * 周期 = `POLICY_CACHE_TTL_MS`（5min）：与 TTL 对齐，语义是"缓存到期就主动续上"。
     * 不另设独立常量，避免与 TTL 漂移导致定时器在 TTL 内跑空（命中缓存白白花一次 tick）。
     */
    protected startBackgroundRefresh(): void;
    protected stopBackgroundRefresh(): void;
    /**
     * 单次定时刷新 tick。
     *
     * 主动 forceRefresh 的条件：当前缓存 source ∈ {'remote', 'stale-cache'}。
     *  - 'remote'：正常路径，5min 续期，让进程留存期间感知后端策略变更；
     *  - 'stale-cache'：cli 端"启动期 disk fallback 写入内存"或上次 fetch 失败的残留。
     *    后者是用户实际遇到的场景 B 根因——若 tick 不刷新 stale-cache，cli 启动后
     *    整个生命周期不会再发 user-check，UI 模型列表永远卡在旧策略上。
     *
     * 跳过的条件：
     *  - 缓存为空：consumer 来调时 service 自然会发请求；
     *  - 'fail-open'：30s 短 TTL 已经在驱动重试，叠加 5min 强刷会让 30s 节奏失效；
     *  - 'bypass-*'：bypass 路径不应主动 fetch。
     *
     * 关于 stale-cache 死循环风险：原作者担心"定时器 fetch → 失败 → stale-cache → 翻转 →
     * sync(true) → ..."的风暴。这条担忧现在已被 fail-open 缓存路径化解：fetch 真失败时
     * `refresh()` 在无内存缓存的情况下会写入 fail-open 短 TTL 缓存（line 376-385），
     * 不会反复返回 stale-cache 触发 listener 风暴。
     *
     * 公开为 `protected` 是为了 spec 能直接驱动单 tick，避开真实 setInterval 的不可控性。
     */
    protected refreshTick(): Promise<void>;
    getPolicy(options?: PolicyCheckOptions): Promise<MemberCustomModelPolicySnapshot>;
    onChanged(listener: Listener): () => void;
    /**
     * 缓存内容变化通知：写入内容不同的快照或缓存被清空（切账号）时触发，`fetchedAt` 单独变化不触发。
     *
     * 与 `onChanged` 的区别：`onChanged` 只在 allowed 翻转 / 首次拿到结果时触发，驱动 product sync；
     * 本事件覆盖 reason / policy_mode / source 变化与清空，供「只读缓存」的消费方（如 daemon 可订阅读）失效重读。
     */
    onSnapshotChanged(listener: () => void): () => void;
    /** 所有缓存写入的唯一入口：内容（不含 fetchedAt）变化时通知 `onSnapshotChanged`。 */
    protected setCachedSnapshot(next: MemberCustomModelPolicySnapshot | undefined): void;
    protected isPolicyFeatureEnabled(): boolean;
    /** 企业策略 feature 开关从关变开时，企业账号若还没有本账号缓存就补拉一次；其余配置变化不触发拉取。 */
    protected onProductConfigurationChanged(): void;
    /**
     * fail-open / 无缓存时由所有者在短 TTL 后自行重试：只读缓存的消费方不会懒触发 `getPolicy()`，
     * 不重试会让「启动时后端异常 → fail-open 放行」一直持续到 5min 定时器（它对 fail-open 也跳过）。
     */
    protected scheduleDegradedRetry(ownerKey: string): void;
    protected clearFailOpenRetry(): void;
    /**
     * 同步读取当前快照，绝不发请求。专供 `ProductProvider.provide()` 同步链路调用。
     *
     * 与 `getPolicy()` 的关键差异：
     *  - `getPolicy()` 在 cache miss 时会发 HTTP（async，可能阻塞）；
     *  - `getCachedSnapshot()` 在 cache miss 时返回 undefined（sync，永不阻塞），由调用方
     *    搭配 `scheduleRefresh()` 在 microtask 上启动后台 fetch。
     *
     * 这条同步路径是修复"sync↔HTTP 死锁"的核心：`ProductProvider.provide()` 是
     * `productManager.doSync()` 的同步分支，HTTP request interceptor 内 `waitConfiguration()`
     * 又依赖 doSync 完成才 emit；任何在 provide() 内 await HTTP 的代码都会和 doSync
     * 形成循环依赖，product cache miss 时必死锁。详见 docs/enterprise-policy-design.md §11。
     *
     * **不**做 TTL 检查：cache miss 路径已通过 `scheduleRefresh()` 触发后台 fetch，
     * 让 `getPolicy()` 自己负责 TTL 决策即可；这里只关心"当下能给出的最新快照是什么"。
     */
    getCachedSnapshot(): MemberCustomModelPolicySnapshot | undefined;
    /**
     * 在 microtask 上调度一次后台 fetch；in-flight 时去重；永不抛错。
     *
     * **必须用 microtask 而非 setTimeout**：
     *  - microtask 在当前同步代码（doSync）跑完后立刻执行，cli `-p` 短进程几秒退出场景下也保证执行；
     *  - setTimeout(fn, 0) 在 cli 极端短场景下可能被进程退出抢先丢弃。
     *
     * 设计语义：`scheduleRefresh()` 不接 callback、不返回 promise——它只负责"启动一次 fetch"。
     * fetch 结果通过 service 已有的 `onChanged → triggerProductSync` 链路自然传播：
     *  - 翻转 → `productManager.sync(true)` → 下一轮 doSync 命中缓存
     *  - 未翻转 → 缓存就绪，下一次 provide() 同步读到最新值
     */
    scheduleRefresh(): void;
    /**
     * 守卫入口：委托 `getPolicy()` 决策（bypass / 缓存命中 / fetch / fail-open）；
     * 快照 `allowed=false` 时抛 `MemberCustomModelPolicyDeniedError(reason)`，由调用方决定是否映射到
     * RPC 错误响应；快照 `allowed=true` 时直接返回快照。
     *
     * **注意**：本方法委托 `getPolicy()`，可能触发后端 fetch（TTL 过期或 `options.forceRefresh`）；
     * 调用方应在异步上下文中容忍最长 `POLICY_FETCH_TIMEOUT_MS`（约 1.5s）。
     */
    assertOperationAllowed(options?: PolicyCheckOptions): Promise<MemberCustomModelPolicySnapshot>;
    /**
     * 实际触发 fetch 并写缓存的内部方法。
     * 包含 fail-open 兜底与「策略翻转 → productManager.sync(true)」的联动。
     *
     * **stale-write 防御**：本 PR 允许 A、B 两个账号的 fetch 并行（sessionSub 清
     * `pendingFetch` 引用后旧 promise 自然 resolve），如果 B 的 disallow 已经先 resolve
     * 写了 `cachedSnapshot`，A 的 allowed 或 fail-open 结果再晚到，会把 cache 改成
     * `ownerKey=A`：当前仍在 B 账号 → `getCachedSnapshot` 走 cache miss → 同步链路
     * fail-open allow-all → 企业自定义模型短暂放行；同时 listener 还会按旧账号 allowed
     * 触发一次 `productManager.sync(true)`。
     *
     * 修复：每次 `await` 边界返回后重新计算 `currentOwnerKey`，若不再匹配本次 fetch 启动时
     * 的 `ownerKey`，只把结果返回给原调用者（其 promise 仍由 `getPolicy` 的去重逻辑持有
     * 给"老调用者"），不写 `cachedSnapshot`、不 `notify`、不 `triggerProductSync`，也不
     * 触发翻转检测——`previousAllowed` 是 fetch 启动时的旧账号缓存值，跨账号比对没有意义。
     * catch 分支同样保护，避免旧账号 5xx → fail-open 写入覆盖当前账号已 fresh 的缓存。
     */
    protected refresh(ownerKey: string): Promise<MemberCustomModelPolicySnapshot>;
    /**
     * 从企业管理后台拉取策略。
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
     * - HTTP 401 → 抛 `EnterpriseCustomModelPolicyError('unauthorized', 401, err)`，
     *   `refresh()` 会按 bypass-anonymous 处理（不写缓存、不上报 failOpen）。
     * - 5xx / 网络 / 超时 / JSON schema 校验失败 / `code !== 0` → 抛 `EnterpriseCustomModelPolicyError(...)`，
     *   `refresh()` 会按 stale-cache（有缓存）/ fail-open（无缓存）处理并上报 telemetry。
     */
    protected fetchFromServer(): Promise<UserCheckResp>;
    /**
     * 解析 `restOperations.get` 拿到的响应体。优先按 `{ code, data }` 信封解析；
     * 同时兼容裸返 `UserCheckResp` 的旧路径。
     */
    protected parseUserCheckBody(body: unknown): UserCheckResp;
    protected assertUserCheckShape(value: unknown): UserCheckResp;
    protected computeOwnerKey(account: AccountLike | undefined): string | undefined;
    protected notifyListeners(snapshot: MemberCustomModelPolicySnapshot): void;
    protected triggerProductSync(): void;
    /**
     * 上报 check 事件。
     * VSCode 阶段使用 Logger 结构化输出，等同于 desktop 的 telemetry channel；
     * 真实接入 EventService 后只需替换这一个方法。
     */
    protected reportCheck(snapshot: MemberCustomModelPolicySnapshot, durationMs: number): void;
    protected reportFailOpen(err: unknown): void;
    protected reportInvalidMode(snapshot: MemberCustomModelPolicySnapshot): void;
}
export {};
