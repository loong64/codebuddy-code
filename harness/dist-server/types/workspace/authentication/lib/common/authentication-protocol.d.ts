import { CustomError } from '@celljs/core';
import type { WecomStatus } from '../../../core/lib/common/wecom-status.mjs';
import { AuthenticationType } from '../../../product/lib/common/index.js';
import { Span } from '../../../telemetry/lib/common/index.js';
import { BehaviorSubject, Subject } from 'rxjs';
export declare const AUTHENTICATION_PROVIDER_ID = "codingcopilot";
export declare const AuthenticationProvider: unique symbol;
export declare const AuthenticationStorage: unique symbol;
export declare const AuthenticationManager: unique symbol;
export declare const AuthenticationStartupGate: unique symbol;
export { ProductEnvService } from '../../../product/lib/common/index.js';
export interface AuthenticationStartupGate {
    wait(): Promise<void>;
}
/**
 * prewarm 激活门（可选依赖，中立抽象）。
 *
 * 由宿主（如 agent-cli）在支持 prewarm 的产品下**可选**绑定：把自己的
 * prewarm 状态服务适配到这里，让上游 authentication 包无需反向依赖下游即可
 * 在待命→激活切换时被回调。未绑定（普通产品 / 单测）时按 `@Optional()` 注入
 * 为 undefined，AuthenticationManager 退化为"非 prewarm 冷启动"正常路径。
 *
 * 语义与 agent-cli PrewarmStateService 的 onActivated 契约一致：handler 必须是
 * 非阻塞点火，activate 落定后按注册顺序 fire。
 */
export declare const PrewarmActivationGate: unique symbol;
export interface PrewarmActivationGate {
    /**
     * 当前是否处于预热待命态。绑定实现内部判据（如 agent-cli 侧 `PrewarmStateServiceImpl`
     * 综合 activated latch 与 `--prewarm` argv 兜底）；上游包无需自己读 argv。
     */
    isStandby(): boolean;
    /** 注册"激活后"回调；activate 落定时（env 已 merge）由宿主点火。 */
    onActivated(handler: () => void): void;
}
/**
 * Cross-process logout tombstone written next to the auth session file. Its
 * presence means "logged out" regardless of auth-file content. The CLI and
 * WorkBuddy storages read/write each other's markers, so the path must always
 * be derived through this helper — never from a per-package literal.
 */
export declare function getLogoutMarkerPath(authFilePath: string): string;
/**
 * 平台身份 header 名常量。
 *
 * ⚠️ 新增 / 删除 / 改名字段时必须同步两份消费方，漏一个就是凭据外泄（Issue #115677）：
 *   1. `AuthenticationManager.buildAuthHeaders()` 的写入分支；
 *   2. `packages/workbuddy-server/src/connector/connector-service.ts` 的
 *      `MANAGED_IDENTITY_HEADER_NAMES` —— 账号切换与启动迁移靠这份名单清理托管身份 header。
 */
export declare const HTTP_HEADER_USER_ID = "X-User-Id";
export declare const HTTP_HEADER_ENTERPRISE_ID = "X-Enterprise-Id";
/** 鉴权方式（如 'oneid'）——网关身份词汇，run-plane 注入（agent-cli server）。 */
export declare const HTTP_HEADER_AUTH_METHOD = "X-Auth-Method";
/** ID 体系归属（如 'tencentcloud'）——网关新增，run-plane 注入。 */
export declare const HTTP_HEADER_ID_SOURCE = "X-Id-Source";
/** base64(JSON{uin, owner_uin, id_source, token_source})——由结构化身份字段组合。 */
export declare const HTTP_HEADER_USERINFO = "X-Userinfo";
export declare const HTTP_HEADER_DEPARTMENT_INFO = "X-Department-Info";
export declare const HTTP_HEADER_TENANT_ID = "X-Tenant-Id";
export declare const HTTP_HEADER_DOMAIN = "X-Domain";
export declare const HTTP_HEADER_NO_USER_ID = "X-No-User-Id";
export declare const HTTP_HEADER_NO_ENTERPRISE_ID = "X-No-Enterprise-Id";
export declare const HTTP_HEADER_NO_DEPARTMENT_INFO = "X-No-Department-Info";
export declare const HTTP_HEADER_NO_AUTHORIZATION = "X-No-Authorization";
/** 设置后拦截器不注入 X-Tenant-Id。不改变 X-No-Enterprise-Id 的既有语义，发出前也不删除。 */
export declare const HTTP_HEADER_NO_TENANT_ID = "X-No-Tenant-Id";
/**
 * 设置此 header 后，认证拦截器将跳过所有内部 header 的注入（Authorization、X-User-Id、X-Enterprise-Id 等）。
 * 用于请求发往自定义端点（如 LiteLLM 网关）时，避免携带 copilot 内部认证信息。
 */
export declare const HTTP_HEADER_SKIP_AUTH_INTERCEPTOR = "X-Skip-Auth-Interceptor";
/**
 * `auth/state` 额外请求头数据源（可选 DI 依赖，中立抽象；Issue #94672）。
 *
 * authentication 包对具体头一无所知：只负责在登录链路的 `auth/state` 请求上
 * 把本 provider 返回的所有 header 原样透传。**具体带哪些头、值怎么取，全部由
 * 业务侧（WorkBuddy Desktop daemon 装配层）在实现里决定**，让上游 authentication
 * 包无需反向依赖 Electron / Turing / qimei 等下游能力。
 *
 * 由宿主**可选**绑定到 CellJS 容器；未绑定（CLI / Web / headless / 单测）时按
 * `@Optional()` 注入为 undefined，`auth/state` 不携带任何额外 header，对这些形态
 * 零影响。
 *
 * 语义约定：**尽力而为、不等待、不阻断登录**。`provide()` 应立即返回当前快照
 * （读缓存 / env），拿不到的头业务侧自己省略即可；内部异常由 authentication 包
 * 兜底吞掉，绝不因遥测公参阻断登录。
 */
export declare const AuthStateHeaderProvider: unique symbol;
export interface AuthStateHeaderProvider {
    /** 返回要附加到 `auth/state` 请求上的额外 header 集合（可能为空）。 */
    provide(): Promise<Record<string, string>>;
}
export declare const enum Edition {
    Pro = "pro",
    Personal = "personal",
    Ultimate = "ultimate",
    Exclusive = "exclusive"
}
export declare enum AuthenticationStoragePriority {
    Disabled = 0,
    Low = 1,
    Normal = 5,
    Heigh = 9
}
export type { WecomStatus };
export interface Account {
    uid: string;
    nickname: string;
    /**
     * 腾讯云账号 UIN（后端 /console/accounts 的 `uin`）。与 `uid`（WorkBuddy 账号）不是一回事：
     * 计费 / 支付 / 签约类参数（openId、ownerUin、Payer）要的都是这个值，混用会被米大师拒。
     * 未开通腾讯云账号时后端不下发。
     */
    uin?: string;
    type: string;
    lastLogin: boolean;
    enterprise?: string;
    enterpriseId?: string;
    enterpriseName?: string;
    enterpriseLogo?: string;
    enterpriseUserName?: string;
    /**
     * 后端拼好的展示名（IOA 用户为「英文名(中文名)」，如 `justinechen(陈剑挺)`）。
     * 仅 IOA 用户有值；非 IOA / 无中文名时后端不下发，展示侧退化到 enterpriseUserName / nickname。
     */
    displayName?: string;
    /** 用户真实头像 URL（后端 /console/accounts 的 avatar_url / avatarUrl 字段），后端不保证有值 */
    avatarUrl?: string;
    /**
     * OneID 租户 account_id（绑定 OneID 时由后端透传，字段名与后端 JSON `oneidAccountId` 一致）。
     * 用于调用 OneID SSO 免登录链接、interlink/applications 等接口必传的 `account_id`。
     */
    oneidAccountId?: string;
    /** 是否是企业超级管理员，由账号列表接口透传。 */
    isAdmin?: boolean;
    departmentFullName?: string;
    /**
     * 当前登录态的登录方式，来自 `GET /v2/plugin/account` 的 `loginMethod`。
     * 空串表示旧登录态（服务端没有登录方式）。
     */
    loginMethod?: string;
    /** 后端 `/accounts` 下发的企微组织来源判定状态，用于前置跳过非企微企业的 `exchange-wecom-token`。 */
    wecomStatus?: WecomStatus;
    pluginEnabled?: boolean;
    idp?: string;
    deployStatus?: {
        statusCode: number;
        statusMsg: string;
        detailMsg: string;
    };
}
export interface AuthToken {
    accessToken: string;
    expiresIn: number;
    expiresAt: number;
    refreshExpiresIn: number;
    refreshExpiresAt: number;
    refreshToken: string;
    tokenType: 'Bearer' | 'ApiKey';
    sessionState?: number;
    notBeforePolicy?: string;
    scope: string;
    domain?: string;
    lastRefreshTime?: number;
}
export interface AuthSession {
    account: Account;
    auth: AuthToken;
    /**
     * IDE 中允许切换的账号列表，继续遵循 `pluginEnabled` 过滤规则。
     */
    accounts?: Account[];
    /**
     * `console/accounts` 返回的未过滤账号快照。
     *
     * 仅用于 WorkBuddy 补齐当前账号的权威元数据（例如 `avatarUrl`）和旧会话自愈；
     * 不得用于 IDE 的账号可选性或权限判断。
     */
    allAccounts?: Account[];
}
export interface AuthState {
    state: string;
    authUrl: string;
}
export interface AuthDevice {
    deviceCode: string;
    userCode: string;
    verificationUri: string;
    verificationUriComplete: string;
    expiresIn: number;
    interval: number;
}
/**
 * Options shared by the logout decision point (`AuthenticationManager.logout`)
 * and the provider hook (`AuthenticationProvider.removeSession`).
 */
export interface LogoutOptions {
    /**
     * Whether to revoke the session on the server (call the server logout
     * endpoint) in addition to clearing local state.
     *
     * Only user-initiated ("manual") logout should set this to `true`. Passive
     * logout (e.g. auto-logout triggered by a 401 on an auth verification path)
     * must leave it `false`/unset: at that point the token is already rejected
     * by the server and the endpoint/refresh-token context is unreliable, so a
     * server revoke call would be useless noise. Defaults to `false`.
     */
    revokeServerSession?: boolean;
}
/**
 * 工作台免登接力码对应的身份（GET /auth/handoff/info，不消费接力码）。
 * 仅 WorkBuddy 使用（Issue #132155）。
 */
export interface HandoffIdentity {
    handoffId?: string;
    uid: string;
    enterpriseId?: string;
    nickname?: string;
    enterpriseName?: string;
    /** 脱敏后的邮箱 / 手机号，仅用于展示。 */
    accountLabel?: string;
}
/** 消费接力码建立的会话，target 为服务端保存的站内路径（可为空）。 */
export interface HandoffSessionResult {
    session: AuthSession;
    target?: string;
}
/**
 * 账号切换确认框展示用的账号摘要（#228461）：只含展示字段，不含 token / 接力码。
 * 当前账号来自本地会话（无脱敏邮箱，accountLabel 为空），目标账号来自 `GET /auth/handoff/info`。
 */
export interface HandoffAccountSummary {
    uid: string;
    enterpriseId?: string;
    nickname?: string;
    enterpriseName?: string;
    /** 脱敏后的邮箱 / 手机号，仅用于展示。 */
    accountLabel?: string;
}
/**
 * 切号确认绑定（#228461）：只证明用户确认了「用 uid=targetUid 替换 uid=currentUid」这一对账号，
 * 不是可以脱离账号复用的布尔开关。daemon 在消费接力码前与提交前都会复核：
 * 当前会话必须仍是 current，接力码身份必须仍是 target，否则拒绝切换。
 */
export interface HandoffSwitchConfirmation {
    currentUid: string;
    currentEnterpriseId?: string;
    targetUid: string;
    targetEnterpriseId?: string;
}
/** 工作台免登只读预检的结果（#170231 / #228461）：是否需要确认切号，以及两个账号的展示信息。 */
export interface HandoffInspection {
    accountChanged: boolean;
    current?: HandoffAccountSummary;
    target?: HandoffAccountSummary;
    /** 仅 accountChanged=true 时返回；原样回传给 loginWithHandoff 才允许替换会话。 */
    confirmation?: HandoffSwitchConfirmation;
}
/** `AuthenticationManager.loginWithHandoff` 的可选参数（#170231 / #228461）。 */
export interface HandoffLoginOptions {
    /**
     * 用户已在主进程确认弹框里同意用 target 替换 current。缺省时，会话提交时点若发现
     * 本次会替换另一个已登录账号，就直接放弃提交，绝不静默切号。
     */
    confirmAccountSwitch?: HandoffSwitchConfirmation;
}
/** `AuthenticationManager.loginWithHandoff` 的结果。 */
export interface HandoffLoginResult {
    /**
     * logged-in：已用接力码建立新会话；already-logged-in：当前已是同一账号，未消费接力码；
     * declined：切号未经用户确认，在消费接力码之前主动放弃，码与会话都不变（#170231）。
     */
    status: 'logged-in' | 'already-logged-in' | 'declined';
    target?: string;
    /**
     * logged-in 时本次提交是否替换了另一个已登录账号，由提交时点的会话快照判定；
     * 未登录时属于首次登录，为 false。提示已前移为提交前确认框，此字段保留作结果观测与协议兼容（#170231）。
     */
    accountChanged?: boolean;
}
export interface AuthenticationProvider {
    getAuthenticationType(): Promise<AuthenticationType[]>;
    support(ctx?: LoginContext): Promise<boolean>;
    createSession(ctx: SignContext): Promise<AuthSession>;
    refreshSession(session: AuthSession, ctx: SignContext): Promise<AuthSession>;
    removeSession(session: AuthSession, options?: LogoutOptions): Promise<void>;
    switchAccount(account: Account, authSession: AuthSession, ctx: SignContext): Promise<AuthSession>;
    checkNetworkConnectivity?(): Promise<APIResult<boolean>>;
    /** 工作台免登：查询接力码身份，不消费。未实现的 provider 不支持接力码登录。 */
    getHandoffIdentity?(code: string, ctx: SignContext): Promise<HandoffIdentity>;
    /**
     * 工作台免登：消费接力码换 token，再用 token 从账号列表定位当前账号，组装会话。
     *
     * @param identity 同一次登录里 `getHandoffIdentity` 的结果。调用方应当透传：
     *     它是 `uid` 的权威来源，并在接力码换票响应缺 `enterpriseId` 时作为企业身份兜底。
     *     省略时退化为只认换票响应里的 `enterpriseId`。
     */
    createSessionFromHandoff?(code: string, ctx: SignContext, identity?: HandoffIdentity): Promise<HandoffSessionResult>;
    /** 用外部签发的 token 解析其绑定的当前账号并组装会话。 */
    createSessionFromToken?(authToken: AuthToken, ctx: SignContext, options?: CreateSessionFromTokenOptions): Promise<AuthSession>;
}
export interface CreateSessionFromTokenOptions {
    /** token 所属企业；个人身份为空。 */
    enterpriseId?: string;
}
export interface AuthenticationStorageStoreOptions {
    /**
     * A refresh write must not clear a cross-process logout tombstone.
     * Ordinary explicit session stores keep their historical behavior.
     */
    preserveLogoutMarker?: boolean;
}
export interface AuthenticationStorageCleanOptions {
    /**
     * Token returned by beginLogout(). File-backed storage uses it to avoid
     * deleting a session written by a newer login while provider logout waits.
     */
    logoutToken?: string;
}
export interface AuthenticationStorage {
    storeSessionSubject: Subject<AuthSession | undefined>;
    priority(): Promise<number>;
    store(session: AuthSession, options?: AuthenticationStorageStoreOptions): Promise<void>;
    restore(): Promise<AuthSession | undefined>;
    /**
     * Publish a logout tombstone before awaiting remote provider cleanup.
     * Storages without a cross-process persistence protocol may omit this.
     */
    beginLogout?(): Promise<string | undefined>;
    /**
     * Returns false when a newer login replaced the tombstone and its session
     * was preserved. Legacy storages may keep returning void.
     */
    clean(options?: AuthenticationStorageCleanOptions): Promise<boolean | void>;
}
export interface LoginContext {
    type?: string;
    abortController?: AbortController;
    errorHandler?: (err: Error) => void;
    /** 鸿蒙华为账号一键登录的 Authorization Code；置位时 provider 直接换 token，跳过浏览器登录。 */
    huaweiAuthCode?: string;
    /**
     * 已登录时再次登录（「登录其它账号」）：新会话提交成功后吊销被替换的旧会话（服务端 sid）。
     * 吊销失败只记日志，不影响新登录结果。
     */
    revokePreviousSession?: boolean;
}
export interface LoginWithSessionOptions {
    /** 新会话提交成功后吊销被替换的旧会话（服务端 sid）；吊销失败只记日志，不影响新会话。 */
    revokePreviousSession?: boolean;
    /**
     * `account-switch` 表示切换账号，不算重新登录，不发 loginCommittedSubject（#184033）。
     */
    source?: 'account-switch';
}
export interface AuthenticationManager {
    initialized: Promise<void>;
    /**
     * 仅覆盖 `restore()` + `currentSessionSubject.next(initSession)` 发布身份这一段，
     * 不等 `productEnvService.switchBySession()` 的远端 `/v3/config` 请求（可能 >3s）。
     * `initialized` 保留"环境就绪"契约不变；本 promise 提供"身份可见"这一更早的独立信号，
     * 供首屏 local 预取 / renderer 短路等只关心 uid 是否可读的下游使用，避免慢网络下这些
     * 消费者跟随 `initialized` 白等 `switchBySession`。doInit 抛错时也会 resolve（fail-open）。
     */
    sessionRestored: Promise<void>;
    initializationError?: Error;
    currentSessionSubject: BehaviorSubject<AuthSession | undefined>;
    /** 一次真实登录完成持久化、currentSessionSubject 发布并完成观察通知后发出；账号切换和启动恢复不触发。 */
    loginCommittedSubject?: Subject<AuthSession>;
    login(ctx?: LoginContext): Promise<boolean>;
    cancelLogin(): void;
    logout(options?: LogoutOptions): Promise<void>;
    refreshSession(): Promise<void>;
    waitForSessionRefresh(): Promise<void>;
    /** Force one authoritative, singleflight refresh after an auth failure. */
    refreshSessionForAuthenticationFailure(): Promise<AuthSession>;
    /**
     * 订阅「续期凭据被服务端拒绝」：provider 刷新时 401/403（`UnauthorizedError`），
     * 即当前 session 已不可恢复。session 本身不清理，是否登出由订阅方决定（issue #140485）。
     */
    onRefreshRejected?(listener: () => void): () => void;
    /** 当前 session 的续期已被服务端拒绝时再通知一次订阅方，不发起续期。 */
    replayRefreshRejection?(): void;
    /** 当前 token 的业务 API 401：白名单路径忽略，其余触发后台续期（不等待、不抛错）。 */
    refreshSessionOnUnauthorized?(url: string): void;
    switchAccount(account: Account): Promise<void>;
    waitAuthSession(): Promise<AuthSession>;
    setAuthenticationProvider(authenticationType: AuthenticationType): Promise<void>;
    clearAuthenticationProvider(): Promise<void>;
    checkNetworkConnectivity(): Promise<APIResult<boolean>>;
    buildAuthHeaders(withAccessToken: boolean, withDepartmentInfo: boolean, needRefreshToken: boolean): Record<string, string>;
    getLoginUrl(): Promise<string | undefined>;
    /**
     * 工作台免登：用一次性接力码登录（Issue #132155）。
     * 已是同一账号时不消费接力码；否则消费并替换当前会话。失败时抛错（401 为 UnauthorizedError）。
     */
    loginWithHandoff?(code: string, options?: HandoffLoginOptions): Promise<HandoffLoginResult>;
    /** 工作台免登只读预检：判断当前已登录账号是否会变化，并返回两个账号的展示信息，不消费接力码、不替换会话（#170231 / #228461）。 */
    inspectHandoff?(code: string): Promise<HandoffInspection>;
    /** 用外部签发的 token 查账号并组装会话，不写入存储、不替换当前会话。 */
    createSessionFromToken?(authToken: AuthToken, options?: CreateSessionFromTokenOptions): Promise<AuthSession>;
    /**
     * 写入由 `createSessionFromToken` 组装的会话并替换当前会话；被并发登录 / 登出抢占时抛 CanceledError。
     * 身份从旧会话直接切到新会话，中间不发布未登录状态。
     * `source: 'account-switch'` 表示切换账号，此时不发 loginCommittedSubject（切换账号不算重新登录，#184033）。
     */
    loginWithSession?(session: AuthSession, options?: LoginWithSessionOptions): Promise<void>;
}
export type APIResult<R = any, E = unknown> = Promise<[error: E, response: null | R] | [error: null, response: R]>;
export interface SignContext {
    type?: string;
    abortController: AbortController;
    traceSpan: Span;
    /**
     * 由 openAuthUrl() 在 externalUriOpener.open() 成功返回后设为 true。
     * 供 signIn() 的 catch 块判断：如果超时且 browserOpened !== true，
     * 则更可能是"浏览器未打开"而非网络慢，应映射为 AUTH_OPEN_EXTERNAL_LINK_FAILED。
     */
    browserOpened?: boolean;
    /** 见 `LoginContext.huaweiAuthCode`。 */
    huaweiAuthCode?: string;
}
export declare enum ProductEnviroment {
    External = "external",
    Internal = "internal",
    IOA = "iOA",
    Selfhosted = "selfhosted",
    Cloudhosted = "cloudhosted"
}
export interface ProductEnvService {
    switch(env?: ProductEnviroment): Promise<void>;
    switchBySession(session?: AuthSession): Promise<void>;
    getCurrent(): Promise<ProductEnviroment | undefined>;
}
export declare const ENV_KEY_CODEBUDDY_COPILOT_INTERNET_ENVIRONMENT = "CODEBUDDY_COPILOT_INTERNET_ENVIRONMENT";
export declare const X_USER_ID = "X-User-Id";
/**
 * 认证错误 code 枚举。
 *
 * 这些 code 是跨进程稳定的字符串标识。由于 WS/IPC 传输只序列化 `error.message`，
 * 消费方（renderer / 其他 app）无法通过 `instanceof` 判断类型。约定：
 * main 进程 handler 在重抛错误时，将 code 作为 `error.message` 前缀
 * （形如 `AUTH_TIMEOUT: xxx`），消费方按前缀识别。
 */
export declare const AuthErrorCode: {
    readonly OpenExternalLinkFailed: 'AUTH_OPEN_EXTERNAL_LINK_FAILED';
    readonly Sign: 'AUTH_SIGN_FAILED';
    readonly Timeout: 'AUTH_TIMEOUT';
    readonly Canceled: 'AUTH_CANCELED';
    readonly IpLimit: 'AUTH_IP_LIMIT';
    readonly Unauthorized: 'AUTH_UNAUTHORIZED';
    readonly Network: 'AUTH_NETWORK_ERROR';
    readonly PermissionDenied: 'AUTH_PERMISSION_DENIED';
    /**
     * 后端返回的 license 相关错误（座位数已达上限 / license 已过期 / 试用期已结束等）。
     * 这类错误的具体文案以后端 `msg` 为准，应在 UI 直接展示原始消息，不要替换成本地兜底文案。
     */
    readonly License: 'AUTH_LICENSE';
    readonly Unknown: 'AUTH_UNKNOWN';
};
export type AuthErrorCode = typeof AuthErrorCode[keyof typeof AuthErrorCode];
export declare class TimeoutError extends CustomError {
    readonly code: AuthErrorCode;
}
export declare class CanceledError extends CustomError {
    readonly code: AuthErrorCode;
}
export declare class OpenExternalLinkError extends CustomError {
    readonly code: AuthErrorCode;
}
export declare class SignError extends CustomError {
    readonly code: AuthErrorCode;
}
export declare class SignIpLimitError extends CustomError {
    readonly code: AuthErrorCode;
}
/**
 * 登录时后端返回的 license 相关错误（如座位数已达上限、license 已过期、试用期已结束等）。
 * 错误信息以服务端返回的 `msg` 为准，由客户端直接展示给用户。
 */
export declare class SignLicenseError extends CustomError {
    readonly code: number;
    readonly msg: string;
    constructor(code: number, msg: string);
}
export declare class UnauthorizedError extends CustomError {
    readonly code: AuthErrorCode;
}
