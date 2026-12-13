import { RestOperations } from '@celljs/http';
import { AuthenticationType, ClientInfoProvider, ProductConfiguration, ProductManager } from '../../../product/lib/common/index.js';
import { ExternalUriOpener } from '../../../runtime/lib/common/index.js';
import { Logger, type Span } from '../../../telemetry/lib/common/index.js';
import { AuthStateHeaderComposer } from './auth-state-header-composer.js';
import { Account, APIResult, AuthenticationProvider, AuthSession, AuthState, AuthToken, type CreateSessionFromTokenOptions, LoginContext, LogoutOptions, ProductEnvService, SignContext } from './authentication-protocol.js';
/**
 * External-link auth variant whose current account is scoped by the token.
 *
 * Login and refresh both resolve the account from `/account` instead of reading
 * `/accounts` and choosing/merging from a list.
 */
export declare class AccountScopedExternalLinkAuthenticationProvider implements AuthenticationProvider {
    protected readonly productManager: ProductManager;
    protected readonly productEnvService: ProductEnvService;
    protected readonly externalUriOpener: ExternalUriOpener;
    protected readonly restOperations: RestOperations;
    protected readonly logger: Logger;
    protected readonly clientInfoProvider: ClientInfoProvider;
    /**
     * `auth/state` 额外请求头组装器（Issue #146973）。
     * composer 内部处理 `AuthStateHeaderProvider` 的可选注入、兜底和日志；本类
     * 与 `ExternalLinkAuthenticationProvider` 平行持有同一个 composer，保证两个
     * provider 发出的 `/auth/state` 请求头保持一致。
     */
    protected readonly authStateHeaderComposer: AuthStateHeaderComposer;
    protected configuration: ProductConfiguration;
    protected lastBrowserOpenSuccess: boolean;
    lastAuthUrl: string | undefined;
    protected lastAuthApiOrigin: string | undefined;
    protected initContext(): void;
    support(ctx?: LoginContext): Promise<boolean>;
    getAuthenticationType(): Promise<AuthenticationType[]>;
    checkNetworkConnectivity(): Promise<APIResult<boolean>>;
    createSession(ctx: SignContext): Promise<AuthSession>;
    refreshSession(session: AuthSession, ctx: SignContext): Promise<AuthSession>;
    removeSession(session?: AuthSession, options?: LogoutOptions): Promise<void>;
    switchAccount(account: Account, authSession: AuthSession, ctx: SignContext): Promise<AuthSession>;
    /**
     * 用已签发的 token 组装会话。当前账号只认 `GET /account` 对这张 token 的回答，
     * `enterpriseId` 用来核对返回值。
     */
    createSessionFromToken(authToken: AuthToken, ctx: SignContext, options?: CreateSessionFromTokenOptions): Promise<AuthSession>;
    private assertTokenAccountMatches;
    private toSessionAccountLists;
    protected openAuthUrl(authState: AuthState, handoffSpan?: Span): Promise<void>;
    /**
     * 打开登录页前改写 URL 的可覆写钩子（默认 no-op）。
     *
     * 只在 URL 已对齐 auth/state 实际域、尚未定稿时调用；子类用它把站点改到与当前
     * 运行环境一致的位置，无需整段覆写 `openAuthUrl` 而丢失设备指纹、埋点参数、
     * `urlSubject` 订阅与「打开失败不中断轮询」等基类保证。
     */
    protected decorateAuthUrl(_url: URL): Promise<void>;
    private fetchAuthState;
    private loopGetToken;
    private loopGetCurrentAccount;
    protected fetchCurrentAccount(auth: AuthToken, ctx: SignContext, requestSpan?: Span): Promise<Account>;
    protected enterpriseHeaders(auth?: AuthToken): Record<string, string>;
    protected calculateExpiresAt(authToken: AuthToken): void;
    private isAuthenticationInvalidError;
    protected get endpoint(): string;
    protected get prefixPath(): string;
}
