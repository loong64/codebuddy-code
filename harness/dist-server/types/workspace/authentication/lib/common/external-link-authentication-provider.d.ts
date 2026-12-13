import { RestOperations } from '@celljs/http';
import { AuthenticationType, ClientInfoProvider, ProductManager } from '../../../product/lib/common/index.js';
import { ExternalUriOpener } from '../../../runtime/lib/common/index.js';
import { Logger, type Span } from '../../../telemetry/lib/common/index.js';
import { type AccountSnapshot } from './account-utils.js';
import { AuthStateHeaderComposer } from './auth-state-header-composer.js';
import { type LoginObservationContext } from './authentication-observation.js';
import { Account, APIResult, AuthenticationProvider, AuthSession, AuthToken, HandoffIdentity, HandoffSessionResult, LoginContext, LogoutOptions, ProductEnvService, SignContext, SignLicenseError } from './authentication-protocol.js';
/** 登录漏斗步骤回调，由外部消费者（如 workbuddy-server）注入上报逻辑。 */
export type LoginStepCallback = (step: string, dims: Record<string, string>) => void;
/**
 * 本轮登录要交给 Web 登录页的偏好，原样拼进 authUrl。
 * 取值由登录页校验（`apps/web/login/src/utils/force-login.ts`），客户端不做白名单。
 */
export interface LoginPageHints {
    /** `force_login_type`：默认选中的登录方式，如 `wecom`。 */
    forceLoginType?: string;
    /** `force_login=1`：进入登录页时先清掉浏览器里已有的登录态。 */
    forceLogin?: boolean;
}
/**
 * 模块级 setter：注入登录漏斗步骤回调。
 * @param callback 回调函数，undefined 表示清除
 * @param onlyIfVersion 可选，传入时只有当前 version 匹配才执行清除（防止旧轮 finally 覆盖新轮）
 * @param loginSessionId 可选，当前登录会话 ID，供 openAuthUrl 注入到 authUrl 中传递给 Web 登录页
 * @param observationOrDeviceNonce 可选：{@link LoginObservationContext}=宿主登录观测（与回调同生命周期）；
 *   或 `string`=设备指纹（`ww_device_nonce`，只传指纹时的简写）。两类同时存在时传
 *   `(…, observation, deviceNonce)`。
 * @param deviceNonce 可选，第 4 参是观测上下文时，第 5 参传设备指纹
 * @param loginPageHints 可选，本轮登录页偏好（`force_login_type` / `force_login`）
 * @returns 设置后的 version
 */
export declare function setLoginStepCallback(callback: LoginStepCallback | undefined, onlyIfVersion?: number, loginSessionId?: string, observationOrDeviceNonce?: LoginObservationContext | string, deviceNonce?: string, loginPageHints?: LoginPageHints): number;
/**
 * 本轮登录的设备指纹。
 *
 * 导出给 {@link AccountScopedExternalLinkAuthenticationProvider} 共用——它不继承
 * 本类却各有一份 `openAuthUrl`，两边必须读同一份状态，否则改了一处另一处照样不带。
 */
export declare function getLoginDeviceNonce(): string | undefined;
/**
 * 把本轮登录页偏好拼进 authUrl（仅 workbuddy 平台）。
 *
 * 两个 provider 的 `openAuthUrl` 各有一份，都调这里，免得只改一处。
 */
export declare function appendLoginPageHintParams(url: URL, platform: string | undefined): void;
/** Whether the host registered login observation; other products keep their login URLs unchanged. */
export declare function hasHostLoginObservation(): boolean;
/**
 * 工作台免登（Issue #131376）：从 `/accounts` 快照里定位接力码对应的账号。
 *
 * 替代已下线的 `GET /auth/handoff/account`。身份由 `uid` + `enterpriseId` 共同确定，
 * 二者都来自服务端（`handoff/info` / `handoff/token`），前端只做匹配不做推断。
 *
 * 匹配不到时返回 `undefined`，由调用方失败掉这次免登——**绝不**退化到「挑一个同 uid 的账号」：
 * 接力码此时已被消费，静默登进另一个企业比直接报错严重得多。
 *
 * 抽成模块级 pure function 便于单测，不依赖类内部状态。
 */
export declare function findAccountByHandoffIdentity(accounts: Account[], uid: string, enterpriseId: string | undefined): Account | undefined;
/** 让 Web 登录页加入宿主登录 journey（仅国内版 workbuddy 平台）；宿主未注册观测时不改 URL。 */
export declare function appendHostLoginJourneyParams(url: URL, platform: string | undefined, handoffSpan?: Span): void;
interface AuthState {
    state: string;
    authUrl: string;
}
/**
 * 从 `/auth/state` 失败时的 axios error 中识别 license 相关错误码（席位已满 / 许可到期 / 试用结束）。
 *
 * 服务端约定：license 类错误以 HTTP 400 + body `{ code, msg }` 的方式返回，axios 会抛出该错误，
 * body 位于 `error.response.data`。
 *
 * 抽成模块级 pure function 便于单元测试，不依赖类内部状态。
 *
 * @returns 命中 license 错误码时返回 SignLicenseError 实例，否则返回 undefined
 */
export declare function toSignLicenseError(error: unknown): SignLicenseError | undefined;
export declare class ExternalLinkAuthenticationProvider implements AuthenticationProvider {
    protected readonly productManager: ProductManager;
    protected readonly productEnvService: ProductEnvService;
    protected readonly externalUriOpener: ExternalUriOpener;
    protected readonly restOperations: RestOperations;
    protected readonly logger: Logger;
    protected readonly clientInfoProvider: ClientInfoProvider;
    /**
     * `auth/state` 额外请求头组装器（Issue #146973）。
     * composer 内部处理 `AuthStateHeaderProvider` 的可选注入、兜底和日志，
     * 保证两个平行的 provider（本类 + account-scoped 变体）走同一套 header 组装路径。
     */
    protected readonly authStateHeaderComposer: AuthStateHeaderComposer;
    private configuration;
    /**
     * The last auth URL that was opened in the browser.
     * Used to allow users to manually copy/open the URL if the browser didn't open automatically.
     */
    lastAuthUrl: string | undefined;
    /**
     * openAuthUrl() 最近一次调用 externalUriOpener.open() 的结果。
     * 通过实例字段（而非返回值）承载，避免改动 openAuthUrl 的 Promise<void> 签名、
     * 破坏 agent-cli 等子类的 override。createSession 据此设置 ctx.browserOpened。
     */
    protected lastBrowserOpenSuccess: boolean;
    /** auth/state 打通后的逻辑域名。产品 endpoint 不会跟着切备，打开登录页要用这个。 */
    protected lastAuthApiOrigin: string | undefined;
    protected init(): void;
    checkNetworkConnectivity(): Promise<APIResult<boolean>>;
    support(ctx?: LoginContext): Promise<boolean>;
    getAuthenticationType(): Promise<AuthenticationType[]>;
    createSession(ctx: SignContext): Promise<AuthSession>;
    refreshSession(session: AuthSession, ctx: SignContext): Promise<AuthSession>;
    removeSession(session?: AuthSession, options?: LogoutOptions): Promise<void>;
    switchAccount(account: Account, authSession: AuthSession, ctx: SignContext): Promise<AuthSession>;
    /**
     * 工作台免登（Issue #132155）：查询接力码对应的身份，不消费接力码。
     * 服务端据此把接力码状态标记为 received。接力码不进日志、不进 URL 以外的任何位置。
     */
    getHandoffIdentity(code: string, ctx: SignContext): Promise<HandoffIdentity>;
    /**
     * 工作台免登（Issue #132155）：消费接力码换 token → 从账号列表定位当前账号 → 组装会话。
     * 不复用 /login/account?state=，也不传 X-Enterprise-Id，避免进错企业。
     *
     * Issue #131376：不再调 `GET /auth/handoff/account`。该接口返回的字段本来就会被紧随其后的
     * `/accounts` 同身份项整体覆盖（见 `mergeCurrentAccountDetails`），真正起作用的只有
     * uid / enterpriseId / type：前两者在 `handoff/info`、`handoff/token` 的响应里已经有了，
     * type 从快照条目取即可。少一次请求即少一个 RTT，而免登冷启动是用户可感知的等待。
     */
    createSessionFromHandoff(code: string, ctx: SignContext, identity?: HandoffIdentity): Promise<HandoffSessionResult>;
    /** 接力码接口的错误归一：401/403 → UnauthorizedError（接力码无效/过期/已使用），其余原样抛出。 */
    private normalizeHandoffError;
    private fetchAuthState;
    protected openAuthUrl(authState: AuthState, handoffSpan?: Span): Promise<void>;
    /**
     * 打开登录页前对 authUrl 追加环境相关参数的可覆写钩子。
     * 基类默认不追加任何参数；子类（如 CLI IOA 分支）覆写此方法即可注入自己的 query，
     * 无需整段覆写 openAuthUrl 而丢失基类的 version/launch_schema 注入、urlSubject 订阅、
     * await open() 与「打开失败不中断轮询」等健壮性保证（参见 #59287）。
     */
    protected decorateAuthUrl(_url: URL): Promise<void>;
    private loopGetToken;
    private loopGetAccount;
    /**
     * @param preserveSessionAvatar 见 `MergeCurrentAccountDetailsOptions.preserveSessionAvatar`。
     *     新登录 / 切账号入口传 `false`，避免用磁盘 session 里旧身份的 avatarUrl 覆盖新身份；
     *     `refreshSession`（同 session 续期）保持默认 `true`，容忍 `/console/accounts` 抖动。
     */
    protected mergeAccountFromSnapshot(account: Account, accountSnapshot: AccountSnapshot, preserveSessionAvatar?: boolean): Account;
    /**
     * 可用于定位「当前账号」的快照条目。
     *
     * WorkBuddy 认的是未过滤列表：`pluginEnabled` 只描述 IDE 插件可用性，不能用来
     * 丢弃 WorkBuddy 当前账号。IDE 保持原有的 `pluginEnabled` 过滤语义。
     */
    private snapshotCandidates;
    protected toSessionAccountLists(accountSnapshot: AccountSnapshot): Pick<AuthSession, 'accounts' | 'allAccounts'>;
    private isWorkbuddyPlatform;
    /**
     * @param options.rethrowError 账号列表取不到时是否抛错。默认 `false`（保持历史行为：
     *     登录 / 续期 / 切账号路径容忍 `/accounts` 抖动，返回空快照由调用方兜底）。
     *     免登路径必须传 `true`——那里 `/accounts` 是当前账号的唯一来源，静默返回空快照
     *     会组装出缺字段的会话并落盘（Issue #131376）。
     */
    protected getAccountSnapshot(authToken: AuthToken, ctx: SignContext, options?: {
        rethrowError?: boolean;
    }): Promise<AccountSnapshot>;
    private classifyFailedStep;
    private enterpriseHeaders;
    protected calculateExpiresAt(authToken: AuthToken): void;
    private isIpLimitError;
    private streamToString;
    private isAuthenticationInvalidError;
    get endpoint(): string;
    get prefixPath(): string;
}
export {};
