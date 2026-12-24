/**
 * Enterprise Custom Model Policy 的协议、快照与错误类型。
 *
 * 这些类型在 service 与 filter provider 之间共享：
 * - service 维护 snapshot 缓存与 `onChanged` 通知
 * - filter provider 在 `provide()` 时同步读取 snapshot
 *
 * 后端接口与 WorkBuddy Desktop 共用：
 *   GET {endpoint}/v2/enterprises/:enterpriseId/member-custom-model-policy/user-check
 */
/**
 * 后端 user-check 接口的响应体。
 *
 * 字段契约：业务上**只把 `allowed` 视为强契约**。`policy_mode` / `reason` 都是诊断 /
 * telemetry / 文案映射用的辅助字段，缺失或字面量漂移时按 undefined 透传，**不**让整条
 * 策略链 fail-open。
 *
 * - `policy_mode === 'disabled'`：管理员尚未启用策略，等价于 `allowed: true`（语义上不该阻断）
 * - `policy_mode === 'whitelist'`：白名单模式，`allowed` 表示当前用户是否在白名单
 * - `policy_mode === 'blacklist'`：黑名单模式，`allowed` 表示当前用户是否未在黑名单
 * - `reason === 'INVALID_MODE'`：后端拿到无法识别的 mode，按禁用处理并上报 telemetry
 */
export interface UserCheckResp {
    allowed: boolean;
    policy_mode?: 'all' | 'whitelist' | 'blacklist' | 'disabled';
    reason?: 'DISABLED' | 'NOT_IN_WHITELIST' | 'IN_BLACKLIST' | 'INVALID_MODE';
}
/**
 * snapshot 的来源（用于 telemetry 与调试）。
 *
 * - `bypass-feature-off`：feature flag 关闭，未发请求
 * - `bypass-anonymous`：未登录，未发请求
 * - `bypass-personal`：个人账号（enterpriseId 为空），未发请求
 * - `remote`：从后端拉取的最新结果
 * - `stale-cache`：本次 fetch 失败但有上次成功缓存
 * - `fail-open`：本次 fetch 失败且无缓存，按 allowed=true 兜底
 */
export type PolicySource = 'bypass-feature-off' | 'bypass-anonymous' | 'bypass-personal' | 'remote' | 'stale-cache' | 'fail-open';
/**
 * 策略快照。filter provider 同步读取的对象。
 *
 * `allowed === true` 时 filter provider 必须 return `{}`（不修改 models）。
 * `allowed === false` 时 filter provider 把本地自定义模型从 ctx.current.models 中过滤掉。
 */
export interface MemberCustomModelPolicySnapshot {
    /** 是否允许使用本地自定义模型 */
    allowed: boolean;
    /** 后端返回的策略模式；bypass / fail-open 路径下为 undefined */
    policy_mode?: UserCheckResp['policy_mode'];
    /** 后端返回的 reason；bypass / fail-open 路径下为 undefined */
    reason?: UserCheckResp['reason'];
    /** 快照来源 */
    source: PolicySource;
    /** 快照的拥有者 key，用于账号切换时清缓存。enterprise:<eid>:<uid> 或 personal:<uid> */
    ownerKey?: string;
    /** 快照取得时间戳（ms）。bypass / fail-open 路径下为 undefined */
    fetchedAt?: number;
}
/**
 * 调用 `getPolicy()` / `assertOperationAllowed()` 时的可选项。
 *
 * 与"业务上只把 `allowed` 视为强契约、其它字段缺失 best-effort 透传"的整体哲学一致：
 * 共享 impl 只消费明确声明的字段，未识别字段静默忽略，调用方按需扩展。
 */
export interface PolicyCheckOptions {
    /**
     * 强制刷新：无视 TTL 重新发请求。
     * 用于登录成功 / 账号切换 / feature flag 翻转的关键事件。
     */
    forceRefresh?: boolean;
    /**
     * 调用面，仅用于消费方内部 telemetry 埋点（共享 impl 不消费）。
     */
    surface?: string;
}
/**
 * service 内部统一的错误类型，便于 fail-open 路径区分 401 与 5xx。
 */
export declare class EnterpriseCustomModelPolicyError extends Error {
    readonly httpStatus?: number | undefined;
    constructor(message: string, httpStatus?: number | undefined, cause?: unknown);
}
/** 后端 user-check 接口在 endpoint 下的 path。 */
export declare const USER_CHECK_PATH = "/v2/enterprises/{enterpriseId}/member-custom-model-policy/user-check";
/** 缓存 TTL（毫秒）：5 分钟，与 desktop 实现保持一致。 */
export declare const POLICY_CACHE_TTL_MS: number;
/**
 * fail-open 兜底快照的短 TTL（毫秒）：30 秒。
 *
 * 设计动机：fetch 持续失败（例如后端 404 / 5xx）时，service 会回到 fail-open 路径
 * （`{ allowed: true, source: 'fail-open' }`）。如果 fail-open 路径**不写缓存**，
 * 会导致：
 *  1. 任何串行消费方（filter provider / WorkbuddyCustomModelsProductProvider /
 *     ModelsSettingsPanel）调用 `getPolicy()` 都会重新 fetch，反复打 404；
 *  2. 每次 refresh() 末尾 `previousAllowed === undefined` 走"首次通知"分支，
 *     反复触发 `notifyListeners()` → `WorkbuddyCustomModelsProductProvider` 的
 *     listener 又调 `productManager.sync(true)` → 又触发 provider.provide() →
 *     又 getPolicy() → 又 fetch → 死循环。
 *
 * 把 fail-open 也写入一份带短 TTL 的快照，30s 内不再 fetch；30s 后正常重试，
 * 让后端从 404 恢复后能在一个用户操作周期内自然生效。30s 的取值比 5min 正常
 * TTL 短一个量级，不会"卡 5min"才感知后端恢复。
 */
export declare const POLICY_FAIL_OPEN_CACHE_TTL_MS: number;
/** HTTP 调用超时（毫秒）。 */
export declare const POLICY_FETCH_TIMEOUT_MS = 1500;
/** Telemetry 事件名常量。与 desktop 同名前缀对齐企业策略系列。 */
export declare const EnterpriseCustomModelPolicyEvents: {
    /** 每次 fetch 完成（成功或失败）。含 allowed / policy_mode / reason / durationMs */
    readonly Check: 'enterpriseCustomModelPolicy.check';
    /** 进入 fail-open 兜底路径（无缓存 + 异常）。 */
    readonly FailOpen: 'enterpriseCustomModelPolicy.failOpen';
    /** 后端返回 reason: 'INVALID_MODE'。 */
    readonly InvalidMode: 'enterpriseCustomModelPolicy.invalidMode';
    /** filter provider 一次 provide() 中真实剔除了 ≥ 1 个模型。 */
    readonly FilterApplied: 'enterpriseCustomModelPolicy.filterApplied';
};
export type EnterpriseCustomModelPolicyEvent = (typeof EnterpriseCustomModelPolicyEvents)[keyof typeof EnterpriseCustomModelPolicyEvents];
/** filter provider / service 注入用的 Symbol。 */
export declare const EnterpriseCustomModelPolicyService: unique symbol;
export interface EnterpriseCustomModelPolicyService {
    /** 同步读取当前快照，bypass / 命中缓存 / fail-open 都会同步返回。 */
    getPolicy(options?: PolicyCheckOptions): Promise<MemberCustomModelPolicySnapshot>;
    /** 注册策略变更监听器，返回取消订阅函数。 */
    onChanged(listener: (snapshot: MemberCustomModelPolicySnapshot) => void): () => void;
    /** 守卫：拒绝时抛 MemberCustomModelPolicyDeniedError；放行时返回 snapshot。 */
    assertOperationAllowed(options?: PolicyCheckOptions): Promise<MemberCustomModelPolicySnapshot>;
    /**
     * 同步读取当前快照，**绝不发请求**。专供 ProductProvider 链使用。
     *
     * - bypass 链（feature off / 匿名 / 个人账号）→ 返回对应 bypass 快照（无需 fetch）
     * - 内存缓存命中（任何 source / 任何 fetchedAt 新旧）→ 返回该缓存
     * - 真 cache miss（企业账号且无内存数据）→ 返回 undefined，调用方应同时调 `scheduleRefresh()`
     *
     * **不**做 TTL 检查：理由是调用方在 cache miss 时会立刻 schedule 后台 fetch，
     * `getPolicy()` 自身的 TTL 检查由 schedule 路径承担；同步路径只关心"当下能给出的最新快照"。
     *
     * 设计动机：`ProductProvider.provide()` 是 `productManager.doSync()` 的同步分支，
     * 不允许 await 任何依赖 doSync 完成的资源（如 HTTP request interceptor 等
     * `waitConfiguration()`）。若同步等 HTTP → 会和 doSync 形成 sync↔HTTP 循环依赖，
     * 在 product cache miss 时必死锁（详见 docs/enterprise-policy-design.md §11）。
     */
    getCachedSnapshot(): MemberCustomModelPolicySnapshot | undefined;
    /**
     * 在 microtask 上调度一次后台 fetch。in-flight 时去重。**永不抛错**。
     *
     * 与 `getCachedSnapshot()` 配套使用：provider 在 `getCachedSnapshot` miss 时调用本方法，
     * doSync 跑完后 microtask 才执行，此时 `productManager.configuration` 已 emit，
     * HTTP request interceptor 内的 `waitConfiguration()` 立即 resolve，死锁解除。
     *
     * fetch 完成后，refresh() 内现有的翻转检测会自动调 `productManager.sync(true)`，
     * 让下一轮 doSync 命中缓存自然生效；无需调用方手动协调。
     */
    scheduleRefresh(): void;
}
/**
 * 上层守卫错误：由 `assertOperationAllowed`（写盘前调用）抛出，通过 `code` 字段做
 * discriminated union；调用方（core-services / renderer adapter）按 code 走 `models.policy.*` 文案。
 *
 * 与内部 fetch 错误 `EnterpriseCustomModelPolicyError`（带 `httpStatus`，无 `code`）区分：
 * - 内部错误用于 service 内部的 fail-open / stale-cache 决策；
 * - 守卫错误用于 service 决定 disallow 之后向调用方报告。
 */
export declare class MemberCustomModelPolicyDeniedError extends Error {
    readonly code = "MEMBER_CUSTOM_MODEL_POLICY_DENIED";
    readonly reason: NonNullable<UserCheckResp['reason']>;
    constructor(reason: NonNullable<UserCheckResp['reason']>, message?: string);
}
