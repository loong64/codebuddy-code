/**
 * Enterprise Skill Upload Policy 的协议、快照与错误类型。
 *
 * 这些类型在 service 与上层消费方（chat-ui / plugin-chat RPC）之间共享：
 * - service 维护 snapshot 缓存与 `onChanged` 通知
 * - chat-ui 在挂载 Skills 面板时通过 RPC 拉取 snapshot 决定按钮可见性
 *
 * 后端接口与 WorkBuddy Desktop 共用：
 *   GET {endpoint}/v2/enterprises/:enterpriseId/skill-upload-policy/user-check
 *
 * 与同包 `enterprise-custom-model-policy-types` 同构：仅 path / Symbol / 事件名 / Snapshot type 名 / Error class 名差异。
 */
/**
 * 后端 user-check 接口的响应体。
 *
 * 字段契约：业务上**只把 `allowed` 视为强契约**。`policy_mode` / `reason` /
 * `max_size_bytes` / `require_review` 都是诊断 / telemetry / 文案映射 / 体积守卫用的辅助字段，
 * 缺失或字面量漂移时按 undefined 透传，**不**让整条策略链 fail-open。
 *
 * - `policy_mode === 'disabled'`：管理员尚未启用策略，等价于 `allowed: true`（语义上不该阻断）
 * - `policy_mode === 'whitelist'`：白名单模式，`allowed` 表示当前用户是否在白名单
 * - `policy_mode === 'blacklist'`：黑名单模式，`allowed` 表示当前用户是否未在黑名单
 * - `reason === 'INVALID_MODE'`：后端拿到无法识别的 mode，按禁用处理并上报 telemetry
 *
 * 注意：skill-upload 后端实际返回的字段名是 `mode`（与 member-custom-model-policy 后端的
 * `policy_mode` 不一致）；service 内部 `assertUserCheckShape` 会做归一化，对外统一暴露 `policy_mode`。
 */
export interface UserCheckResp {
    allowed: boolean;
    policy_mode?: 'all' | 'whitelist' | 'blacklist' | 'disabled';
    reason?: 'DISABLED' | 'NOT_IN_WHITELIST' | 'IN_BLACKLIST' | 'INVALID_MODE';
    /** 上传包体积上限（字节）。0 = 不限；后端缺省时字段为 undefined，由上层守卫使用 DEFAULT_SKILL_UPLOAD_MAX_SIZE_BYTES 兜底 */
    max_size_bytes?: number;
    /** 是否需要审核。后端 Skill 端目前恒 false；保留字段以便未来后端把 Skill 接入审核流时无需改 schema */
    require_review?: boolean;
}
/** 默认 Skill 上传包体积上限（字节）：10 MiB。后端缺省该字段时回退到此值。 */
export declare const DEFAULT_SKILL_UPLOAD_MAX_SIZE_BYTES: number;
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
 * 策略快照。chat-ui 通过 RPC 同步消费，决定「+ 导入 Skill」按钮是否渲染。
 *
 * `allowed === true`  → chat-ui 显示按钮（与改造前完全一致）
 * `allowed === false` → chat-ui 不渲染按钮（DOM 中无残留）
 */
export interface SkillUploadPolicySnapshot {
    /** 是否允许导入个人 Skill */
    allowed: boolean;
    /** 后端返回的策略模式；bypass / fail-open 路径下为 undefined */
    policy_mode?: UserCheckResp['policy_mode'];
    /** 后端返回的 reason；bypass / fail-open 路径下为 undefined */
    reason?: UserCheckResp['reason'];
    /** 上传包体积上限（字节）。0 = 不限；缺省/bypass/fail-open 路径下为 undefined，由消费方使用 DEFAULT_SKILL_UPLOAD_MAX_SIZE_BYTES 兜底 */
    max_size_bytes?: number;
    /** 是否需要审核。后端 Skill 端目前恒 false；保留字段以便未来后端把 Skill 接入审核流时无需改 schema */
    require_review?: boolean;
    /** 快照来源 */
    source: PolicySource;
    /** 快照的拥有者 key，用于账号切换时清缓存。enterprise:<eid>:<uid> 或 personal:<uid> */
    ownerKey?: string;
    /** 快照取得时间戳（ms）。bypass / fail-open 路径下为 undefined */
    fetchedAt?: number;
}
/**
 * 调用 `getPolicy()` / `assertOperationAllowed()` / `assertWithinSizeLimit()` 时的可选项。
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
     * 例：desktop `handlers/rpc/skill.ts` 传 `'main-skill-import'` /
     * `'main-install-by-path'` / `'main-prepare-from-url'` 区分调用入口。
     */
    surface?: string;
}
/**
 * service 内部统一的错误类型，便于 fail-open 路径区分 401 与 5xx。
 */
export declare class EnterpriseSkillUploadPolicyError extends Error {
    readonly httpStatus?: number | undefined;
    constructor(message: string, httpStatus?: number | undefined, cause?: unknown);
}
/** 后端 user-check 接口在 endpoint 下的 path。 */
export declare const USER_CHECK_PATH = "/v2/enterprises/{enterpriseId}/skill-upload-policy/user-check";
/** 缓存 TTL（毫秒）：5 分钟，与 desktop 实现保持一致。 */
export declare const POLICY_CACHE_TTL_MS: number;
/**
 * fail-open 兜底快照的短 TTL（毫秒）：30 秒。
 *
 * 与 `enterprise-custom-model-policy-types.POLICY_FAIL_OPEN_CACHE_TTL_MS` 同源同值；
 * 防止 fetch 持续失败时反复打 404（用户每次进入 Skill 上传 UI 都会触发 getPolicy()，
 * fail-open 不缓存就会每次 fetch）。详见对应 model 端注释。
 */
export declare const POLICY_FAIL_OPEN_CACHE_TTL_MS: number;
/** HTTP 调用超时（毫秒）。 */
export declare const POLICY_FETCH_TIMEOUT_MS = 1500;
/** Telemetry 事件名常量。与 desktop 同名前缀对齐企业策略系列。 */
export declare const EnterpriseSkillUploadPolicyEvents: {
    /** 每次 fetch 完成（成功或失败）。含 allowed / policy_mode / reason / durationMs */
    readonly Check: 'enterpriseSkillUploadPolicy.check';
    /** 进入 fail-open 兜底路径（无缓存 + 异常）。 */
    readonly FailOpen: 'enterpriseSkillUploadPolicy.failOpen';
    /** 后端返回 reason: 'INVALID_MODE'。 */
    readonly InvalidMode: 'enterpriseSkillUploadPolicy.invalidMode';
};
export type EnterpriseSkillUploadPolicyEvent = (typeof EnterpriseSkillUploadPolicyEvents)[keyof typeof EnterpriseSkillUploadPolicyEvents];
/** service 注入用的 Symbol。 */
export declare const EnterpriseSkillUploadPolicyService: unique symbol;
export interface EnterpriseSkillUploadPolicyService {
    /** 同步读取当前快照，bypass / 命中缓存 / fail-open 都会同步返回。 */
    getPolicy(options?: PolicyCheckOptions): Promise<SkillUploadPolicySnapshot>;
    /** 注册策略变更监听器，返回取消订阅函数。 */
    onChanged(listener: (snapshot: SkillUploadPolicySnapshot) => void): () => void;
    /** 守卫：拒绝时抛 SkillUploadPolicyDeniedError；放行时返回 snapshot。 */
    assertOperationAllowed(options?: PolicyCheckOptions): Promise<SkillUploadPolicySnapshot>;
    /** 体积校验：超限时抛 SkillPackageTooLargeError；max_size_bytes 缺省时回退到 DEFAULT_SKILL_UPLOAD_MAX_SIZE_BYTES。 */
    assertWithinSizeLimit(actualBytes: number, options?: PolicyCheckOptions): Promise<void>;
}
/**
 * 上层守卫错误：由 `assertOperationAllowed` / `assertWithinSizeLimit`（Task 2）抛出，
 * 通过 `code` 字段做 discriminated union；调用方（RPC handler / chat-ui）按 code 走文案。
 *
 * 与内部 fetch 错误 `EnterpriseSkillUploadPolicyError`（带 `httpStatus`，无 `code`）区分：
 * - 内部错误用于 service 内部的 fail-open / stale-cache 决策；
 * - 守卫错误用于 service 决定 disallow 之后向调用方报告。
 */
export declare class SkillUploadPolicyDeniedError extends Error {
    readonly code = "SKILL_UPLOAD_POLICY_DENIED";
    readonly reason: NonNullable<UserCheckResp['reason']>;
    constructor(reason: NonNullable<UserCheckResp['reason']>, message?: string);
}
export declare class SkillPackageTooLargeError extends Error {
    readonly code = "SKILL_PACKAGE_TOO_LARGE";
    readonly maxBytes: number;
    readonly actualBytes: number;
    constructor(maxBytes: number, actualBytes: number, message?: string);
}
