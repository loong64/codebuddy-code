import { Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { AuthenticationType, ProductManager } from '../../../product/lib/common/index.js';
import { Account, AuthenticationProvider, AuthSession, LogoutOptions, SignContext } from './authentication-protocol.js';
export declare class WxAuthenticationProvider implements AuthenticationProvider {
    protected readonly restOperations: RestOperations;
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    private configuration;
    protected init(): void;
    support(): Promise<boolean>;
    getAuthenticationType(): Promise<AuthenticationType[]>;
    createSession(ctx: SignContext): Promise<AuthSession>;
    refreshSession(session: AuthSession, ctx: SignContext): Promise<AuthSession>;
    removeSession(_session?: AuthSession, _options?: LogoutOptions): Promise<void>;
    switchAccount(account: Account, authSession: AuthSession, ctx: SignContext): Promise<AuthSession>;
    private fetchTokenByTmpCode;
    private fetchAccounts;
    get prefixPath(): string;
    get endpoint(): string;
    private enterpriseHeaders;
    private calculateExpiresAt;
    private isAuthenticationInvalidError;
}
