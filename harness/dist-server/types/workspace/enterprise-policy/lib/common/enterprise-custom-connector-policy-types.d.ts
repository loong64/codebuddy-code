/**
 * Enterprise Custom Connector Policy 的协议、快照与错误类型（issue #82350）。
 *
 * 「成员自定义连接器」策略：控制企业成员能否在 WorkBuddy 客户端自行**新增**自定义连接器。
 *
 * 这些类型在 service 与上层消费方（agent-ui connector 面板 RPC）之间共享：
 * - service 维护 snapshot 缓存与 `onChanged` 通知
 * - agent-ui 在挂载连接器面板时通过 RPC 拉取 snapshot 决定「新增连接器」入口可见性
 *
 * 后端接口与 WorkBuddy Desktop 共用：
 *   GET {endpoint}/v2/enterprises/:enterpriseId/connector-upload-policy/user-check
 *
 * 与同包 `enterprise-skill-upload-policy-types` 同构，差异：
 * - connector **无** `max_size_bytes` / `require_review` 业务含义（本期不做体积/审核守卫）
 * - 后端默认 mode 为 `disabled`（全新企业默认禁止所有），但 bypass / fail-open 仍按 `allowed:true` 兜底
 */
/**
 * 后端 user-check 接口的响应体。
 *
 * 字段契约：业务上**只把 `allowed` 视为强契约**。`policy_mode` / `reason` 都是诊断 /
 * telemetry / 文案映射用的辅助字段，缺失或字面量漂移时按 undefined 透传，**不**让整条策略链 fail-open。
 *
 * - `policy_mode === 'disabled'`：禁止所有用户新增（connector 默认值）
 * - `policy_mode === 'whitelist'`：白名单模式，`allowed` 表示当前用户是否在白名单
 * - `policy_mode === 'blacklist'`：黑名单模式，`allowed` 表示当前用户是否未在黑名单
 * - `reason === 'INVALID_MODE'`：后端拿到无法识别的 mode，按禁用处理并上报 telemetry
 *
 * 注意：后端实际返回的字段名可能是 `mode`；service 内部 `assertUserCheckShape` 会做归一化，对外统一暴露 `policy_mode`。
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
 * - `stale-cache`：本次 fetch 失败但有上次成功缓存（含盘上读回的旧 remote 快照）
 * - `fail-open`：本次 fetch 失败且无缓存，failMode='open' 时按 allowed=true 兜底
 * - `fail-closed`：本次 fetch 失败且无缓存，failMode='closed' 时按 allowed=false 兜底；
 *   同步门控真 cache miss 时也会即时返回该来源，均由后台刷新负责收敛
 */
export type PolicySource = 'bypass-feature-off' | 'bypass-anonymous' | 'bypass-personal' | 'remote' | 'stale-cache' | 'fail-open' | 'fail-closed';
/**
 * 后台 user-check 失败且无可信缓存时的兜底模式（issue #199076 P1）。
 *
 * - `open`（默认）：fail-open，保可用性，allowed=true
 * - `closed`：fail-closed，保管控，allowed=false
 *
 * 值来自 `productFeaturesConfig[CUSTOM_CONNECTOR_POLICY_FAIL_MODE_CONFIG_KEY]`，
 * 只接受字面量 `'closed'`，其余一律按 `'open'` 兜底。**不新增 ProductFeature enum**，
 * 也不写死品牌名 / 域名 / 数据目录。
 */
export type CustomConnectorPolicyFailMode = 'open' | 'closed';
/** productFeaturesConfig 中读取 failMode 的 key。 */
export declare const CUSTOM_CONNECTOR_POLICY_FAIL_MODE_CONFIG_KEY = "customConnectorPolicyFailMode";
/**
 * connector 快照的内存 TTL（毫秒）：60 秒，由消费路径懒过期驱动收敛。
 * 与 skill / model policy 的 5min TTL 分开：本策略作用于 MCP 加载侧门控，
 * 每次门控读取都会检查 TTL 并在过期时后台强刷，因此不设后台定时轮询。
 * 失败兜底快照仍取 {@link POLICY_FAIL_OPEN_CACHE_TTL_MS} 的短 TTL 自动重试。
 */
export declare const CUSTOM_CONNECTOR_POLICY_CACHE_TTL_MS: number;
/**
 * 策略快照。agent-ui 通过 RPC 同步消费，决定「新增连接器」入口是否渲染。
 *
 * `allowed === true`  → 显示新增入口（与改造前完全一致）
 * `allowed === false` → 不渲染新增入口（DOM 中无残留）
 */
export interface CustomConnectorPolicySnapshot {
    /** 是否允许新增自定义连接器 */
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
 * 与"业务上只把 `allowed` 视为强契约、其它字段缺失 best-effort 透传"的整体哲学一致。
 */
export interface PolicyCheckOptions {
    /**
     * 强制刷新：无视 TTL 重新发请求。
     * 用于登录成功 / 账号切换 / 进入连接器面板 / 点击/保存前 last-mile refresh 的关键事件。
     */
    forceRefresh?: boolean;
    /**
     * 调用面，仅用于消费方内部 telemetry 埋点（共享 impl 不消费）。
     * 例：区分 `'panel-topbar'` / `'panel-header'` / `'mcp-save'` 等入口。
     */
    surface?: string;
}
/**
 * service 内部统一的错误类型，便于 fail-open 路径区分 401 与 5xx。
 */
export declare class EnterpriseCustomConnectorPolicyError extends Error {
    readonly httpStatus?: number | undefined;
    constructor(message: string, httpStatus?: number | undefined, cause?: unknown);
}
/** 后端 user-check 接口在 endpoint 下的 path。 */
export declare const USER_CHECK_PATH = "/v2/enterprises/{enterpriseId}/connector-upload-policy/user-check";
/** 缓存 TTL（毫秒）：5 分钟，与 skill / model 实现保持一致。 */
export declare const POLICY_CACHE_TTL_MS: number;
/**
 * fail-open 兜底快照的短 TTL（毫秒）：30 秒。
 *
 * 与 `enterprise-skill-upload-policy-types.POLICY_FAIL_OPEN_CACHE_TTL_MS` 同源同值；
 * 防止 fetch 持续失败时反复打 404（用户每次进入连接器面板都会触发 getPolicy()）。
 */
export declare const POLICY_FAIL_OPEN_CACHE_TTL_MS: number;
/** HTTP 调用超时（毫秒）。 */
export declare const POLICY_FETCH_TIMEOUT_MS = 1500;
/** Telemetry 事件名常量。与 skill 同名前缀对齐企业策略系列。 */
export declare const EnterpriseCustomConnectorPolicyEvents: {
    /** 每次 fetch 完成（成功或失败）。含 allowed / policy_mode / reason / durationMs */
    readonly Check: 'enterpriseCustomConnectorPolicy.check';
    /** 进入 fail-open 兜底路径（无缓存 + 异常）。 */
    readonly FailOpen: 'enterpriseCustomConnectorPolicy.failOpen';
    /** 后端返回 reason: 'INVALID_MODE'。 */
    readonly InvalidMode: 'enterpriseCustomConnectorPolicy.invalidMode';
};
export type EnterpriseCustomConnectorPolicyEvent = (typeof EnterpriseCustomConnectorPolicyEvents)[keyof typeof EnterpriseCustomConnectorPolicyEvents];
/** service 注入用的 Symbol。 */
export declare const EnterpriseCustomConnectorPolicyService: unique symbol;
export interface EnterpriseCustomConnectorPolicyService {
    /** 读取当前快照（async，缓存过期 / forceRefresh 时会发 HTTP）。 */
    getPolicy(options?: PolicyCheckOptions): Promise<CustomConnectorPolicySnapshot>;
    /** 注册策略变更监听器（仅在缓存 `allowed` 翻转或账号切换时触发），返回取消订阅函数。 */
    onChanged(listener: (snapshot: CustomConnectorPolicySnapshot) => void): () => void;
    /**
     * 缓存内容变化通知（`fetchedAt` 单独变化不触发；切账号也会触发），返回取消订阅函数。
     * 加载侧同步门控应订阅它而非 {@link onChanged}：failMode='closed' 下 stale-cache / fail-open
     * 收敛为 remote 时 `allowed` 可能不变，onChanged 不触发，门控会滞留在收紧态。
     */
    onSnapshotChanged(listener: () => void): () => void;
    /** 守卫：拒绝时抛 CustomConnectorPolicyDeniedError；放行时返回 snapshot。 */
    assertOperationAllowed(options?: PolicyCheckOptions): Promise<CustomConnectorPolicySnapshot>;
    /**
     * 同步读取当前快照：永不发 HTTP、永不抛错，供加载侧同步门控消费。
     * 内存命中 / 盘上 hook 命中 / failMode 兜底都在这里同步返回；
     * 需要新鲜数据时只通过 {@link scheduleRefresh} 在 microtask 上调度后台 fetch。
     */
    getCachedSnapshot(): CustomConnectorPolicySnapshot | undefined;
    /** 在 microtask 上调度一次 forceRefresh 后台 fetch；in-flight 去重、永不抛错。 */
    scheduleRefresh(): void;
}
/**
 * 上层守卫错误：由 `assertOperationAllowed` 抛出，通过 `code` 字段做 discriminated union；
 * 调用方（RPC handler / agent-ui）按 code 走文案。
 *
 * 与内部 fetch 错误 `EnterpriseCustomConnectorPolicyError`（带 `httpStatus`，无 `code`）区分。
 */
export declare class CustomConnectorPolicyDeniedError extends Error {
    readonly code = "CUSTOM_CONNECTOR_POLICY_DENIED";
    readonly reason: NonNullable<UserCheckResp['reason']>;
    constructor(reason: NonNullable<UserCheckResp['reason']>, message?: string);
}
