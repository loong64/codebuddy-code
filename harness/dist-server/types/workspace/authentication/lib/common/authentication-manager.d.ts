import { Provider } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { FilePathService } from '../../../core/lib/common/index.js';
import { AuthenticationType, ProductManager } from '../../../product/lib/common/index.js';
import { Notifier } from '../../../runtime/lib/common/index.js';
import { EventService, Logger, TraceService } from '../../../telemetry/lib/common/index.js';
import { BehaviorSubject, Subject } from 'rxjs';
import { Account, APIResult, AuthenticationManager, AuthenticationProvider, type AuthenticationStartupGate as IAuthenticationStartupGate, AuthenticationStorage, AuthSession, type AuthToken, type CreateSessionFromTokenOptions, type HandoffInspection, type HandoffLoginOptions, type HandoffLoginResult, LoginContext, type LoginWithSessionOptions, LogoutOptions, type PrewarmActivationGate as IPrewarmActivationGate, ProductEnvService } from './authentication-protocol.js';
/**
 * 注入 doInit 二级探针 sink。仅供 daemon 装配层调用，把 [AuthDoInitProbe] 复制一路
 * 落到 daemon.log；main.log 主 sink 走 celljs Logger 不受影响。
 *
 * 使用示例（daemon `hub/build.ts`）：
 *   const probeLogger = createWorkbuddyScopedLogger('AuthDoInitProbe');
 *   setAuthDoInitProbeSink(line => probeLogger.info(line));
 *
 * 传 undefined 可以卸载 sink（测试收尾用）。
 */
export declare function setAuthDoInitProbeSink(sink: ((line: string) => void) | undefined): void;
export declare class AuthenticationManagerImpl implements AuthenticationManager {
    /** Host observation hook, called after currentSessionSubject published the session. No-op by default. */
    protected observeSession(_session: AuthSession | undefined, _source: string, _observation?: unknown): void;
    /** Captures host metadata while the storage publisher's synchronous context is available. */
    protected captureSessionObservation(): unknown;
    private notifySessionObserver;
    private safelyCaptureSessionObservation;
    protected readonly productManager: ProductManager;
    protected readonly productEnvService: ProductEnvService;
    protected readonly authenticationProvider: Provider<AuthenticationProvider>;
    protected readonly authenticationStorages: AuthenticationStorage[];
    protected readonly eventService: EventService;
    protected readonly traceService: TraceService;
    protected readonly logger: Logger;
    protected readonly restOperations: RestOperations;
    protected readonly filePathService: FilePathService;
    protected readonly notifier: Notifier;
    /**
     * prewarm 激活门（可选）。仅在支持 prewarm 的产品（宿主绑定了实现）下非空；
     * 用于 standby 期注册"激活后加载凭据"回调。未绑定时为 undefined，走非 prewarm 路径。
     */
    protected readonly prewarmActivationGate?: IPrewarmActivationGate;
    protected readonly authenticationStartupGate?: IAuthenticationStartupGate;
    private pendingSignContext?;
    /**
     * 浏览器登录的上下文与 refresh / switch 分开持有：已登录时等待浏览器登录最长 5 分钟，
     * 期间当前会话的定时续期不能中断这一轮登录。
     */
    private pendingLoginContext?;
    private refreshTokenTimer?;
    /** 上次 emit 的 uid 快照；用于 currentSessionSubject 订阅里的变更去重日志。 */
    private lastEmittedUid;
    /** Set by logout() to prevent in-flight async operations from writing session back */
    private loggedOut;
    /** Shared completion barrier for refresh callers and requests using the managed session. */
    private refreshInFlight?;
    private forcedRefreshPromise?;
    /**
     * Wall-clock of the last refresh *attempt* (success or failure).
     * `lastRefreshTime` only moves on success, so business-API 401s would
     * otherwise keep calling refreshSession() and hammer `/auth/token/refresh`.
     */
    private lastRefreshAttemptAt;
    /** 用户主动切换账号优先于后台 refresh，避免 refresh 反向中断切换操作。 */
    private accountSwitchInFlight;
    private readonly refreshRejectedListeners;
    /** 续期被服务端拒绝时的 accessToken；用于冷却期内重放失效结论。 */
    private rejectedAccessToken?;
    /** Prevent concurrent login requests — avoids opening multiple browser tabs */
    private loginInFlight;
    /** #228461：同一接力码的并发免登调用复用在途 Promise，避免第二次调用打断第一次。 */
    private readonly handoffInFlight;
    private static readonly MIN_REFRESH_DELAY_MS;
    private static readonly REFRESH_ATTEMPT_COOLDOWN_MS;
    private subscriptionManager;
    private initializedDeferred;
    private sessionRestoredDeferred;
    private storageSessionRevision;
    private loginAttemptRevision;
    private authOperationRevision;
    private committedLoginRevision;
    private sessionPersistenceTail;
    private disposed;
    initialized: Promise<void>;
    sessionRestored: Promise<void>;
    initializationError?: Error;
    currentSessionSubject: BehaviorSubject<AuthSession | undefined>;
    loginCommittedSubject: Subject<AuthSession>;
    private customAuthenticationProvider?;
    /**
     * Fences asynchronous provider selection. Selecting a provider may await a
     * third-party adapter, so clear/newer selection must take effect before
     * that adapter settles and must prevent its late result from committing.
     */
    private authenticationProviderSelectionRevision;
    protected init(): void;
    private doInit;
    private doInitInternal;
    private subscribeCurrentSessionChanges;
    private getAuthenticationAuthorityKey;
    /**
     * Some legacy providers omit stable account metadata on refresh. Preserve
     * the fields that have historically been inherited, then reject any real
     * authority change before the refreshed credential can be persisted.
     */
    private normalizeAndAssertRefreshedAuthority;
    checkNetworkConnectivity(): Promise<APIResult<boolean>>;
    getLoginUrl(): Promise<string | undefined>;
    /**
     * 最近一次登录时浏览器是否成功打开。
     * false 表示浏览器未能自动打开（如无默认浏览器），上层可据此弹「请手动复制链接」
     * 的提示 toast —— 仅作提示，不中断登录轮询。
     */
    getLastBrowserOpenSuccess(): Promise<boolean>;
    cancelLogin(): void;
    private clearLastAuthUrl;
    login(ctx?: LoginContext): Promise<boolean>;
    private revokeReplacedSession;
    /**
     * 工作台免登（Issue #132155）：用一次性接力码登录。
     *
     * 1. 查询接力码身份（不消费），与当前会话比对 uid + enterpriseId；
     * 2. 同一账号 → 直接返回 already-logged-in，不消费接力码；
     * 3. 未登录或其他账号 → 消费接力码建立新会话；替换会话由提交时点的会话快照判定，
     *    且只有主进程弹框确认过（allowAccountSwitch）才允许替换，避免预检快照被并发登录 / 登出改写
     *    后出现未经确认的静默切号（#170231）。
     *
     * 只新增方法，不改 login()/createSession 的既有流程；并发与登出竞争沿用同一套 revision 守卫。
     */
    loginWithHandoff(code: string, options?: HandoffLoginOptions): Promise<HandoffLoginResult>;
    private runHandoffLogin;
    /**
     * 工作台免登只读预检（#170231 / #228461）：只查询接力码身份并与当前会话比对，
     * 不消费接力码、不写入会话、不触发登录流程。查询失败时抛错，由主进程降级处理。
     * 返回当前账号与目标账号的展示信息，以及仅针对这一对账号有效的切号确认绑定。
     */
    inspectHandoff(code: string): Promise<HandoffInspection>;
    /** 切号确认绑定必须恰好等于「当前会话 → 接力码身份」这一对账号（#228461）。 */
    private isAccountSwitchConfirmed;
    private buildHandoffConfirmation;
    /** 当前会话账号的展示摘要（#228461）：只取展示字段，不暴露 token；本地账号没有脱敏邮箱。 */
    private summarizeHandoffAccount;
    /** 接力码身份的展示摘要（#228461）。 */
    private summarizeHandoffIdentity;
    /** 当前会话与接力码身份是否为同一账号：uid 相同且企业身份一致。 */
    private isSameHandoffAccount;
    /** 选出支持接力码登录的 provider：优先当前生效的 provider，否则在已注册 provider 中查找。 */
    private getHandoffAuthenticationProvider;
    createSessionFromToken(authToken: AuthToken, options?: CreateSessionFromTokenOptions): Promise<AuthSession>;
    /**
     * 写入外部组装好的会话。与 loginWithHandoff 的提交段共用 revision 守卫：
     * 期间有更新的登录 / 登出时放弃写入并抛 CanceledError。
     */
    loginWithSession(session: AuthSession, options?: LoginWithSessionOptions): Promise<void>;
    private getTokenSessionAuthenticationProvider;
    logout(options?: LogoutOptions): Promise<void>;
    refreshSession(): Promise<void>;
    waitForSessionRefresh(): Promise<void>;
    refreshSessionOnUnauthorized(url: string): void;
    onRefreshRejected(listener: () => void): () => void;
    replayRefreshRejection(): void;
    /**
     * 只认 provider 抛出的 `UnauthorizedError`（refresh 接口 401/403）；manager 自己因身份/authority
     * 校验抛的同类错误不算「凭据被拒」。被刷新的 session 已不是当前 session（登出/切号）时不通知。
     */
    private refreshWithProvider;
    /** 当前 session 是否就是续期已被服务端拒绝的那份（重登/切号换了 token 即自然失配）。 */
    private isCurrentSessionRejected;
    private notifyRefreshRejected;
    refreshSessionForAuthenticationFailure(): Promise<AuthSession>;
    private forceRefreshManagedSession;
    switchAccount(account: Account): Promise<void>;
    waitAuthSession(): Promise<AuthSession>;
    /**
     * 构建认证头部信息
     * @param withAccessToken 是否包含访问令牌，默认为true
     * @param withDepartmentInfo 是否包含部门信息，默认为false
     * @param needRefreshToken 是否需要刷新令牌，默认为false
     * @returns 认证头部信息对象
     */
    buildAuthHeaders(withAccessToken: boolean, withDepartmentInfo: boolean, needRefreshToken: boolean): Record<string, string>;
    /** 中断所有在途的签发操作（登录 + refresh / switch）；用于登出、切换等用户主动的身份变更。 */
    private clearPendingSign;
    /** 只中断 refresh / switch 的上下文；后台续期不得中断等待中的浏览器登录。 */
    private clearPendingRefreshSign;
    private clearPendingLogin;
    private storeSession;
    private runSessionPersistence;
    /**
     * 旧版 WorkBuddy 会话没有 allAccounts，必须绕过“30 秒内已刷新”的保护执行一次元数据自愈。
     * 新快照写入后该条件自动失效，不会让每次冷启动都额外请求 console/accounts。
     */
    private shouldRecoverWorkbuddyAccountMetadata;
    private isWorkbuddyProduct;
    private scheduleRefreshSession;
    setAuthenticationProvider(authenticationType: AuthenticationType): Promise<void>;
    clearAuthenticationProvider(): Promise<void>;
    private getAuthenticationProvider;
    private cachedAuthStorage;
    private authStorageResolved;
    private getAuthenticationStorage;
    protected syncProductAfterSessionChange(session?: AuthSession): Promise<void>;
    /**
     * 清理所有资源，防止内存泄漏
     */
    dispose(): void;
}
