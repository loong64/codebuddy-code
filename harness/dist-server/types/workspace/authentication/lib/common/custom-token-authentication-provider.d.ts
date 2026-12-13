import { AuthenticationType, ProductManager } from '../../../product/lib/common/index.js';
import { Logger } from '../../../telemetry/lib/common/index.js';
import { Account, AuthenticationProvider, AuthSession, SignContext } from './authentication-protocol.js';
import { CustomTokenAuthenticationStorage } from './custom-token-authentication-storage.js';
export declare class CustomTokenAuthenticationProvider implements AuthenticationProvider {
    protected readonly productManager: ProductManager;
    protected readonly customTokenAuthenticationStorage: CustomTokenAuthenticationStorage;
    protected readonly logger: Logger;
    support(): Promise<boolean>;
    getAuthenticationType(): Promise<AuthenticationType[]>;
    createSession(ctx: SignContext): Promise<AuthSession>;
    refreshSession(session: AuthSession, ctx: SignContext): Promise<AuthSession>;
    removeSession(session: AuthSession): Promise<void>;
    switchAccount(account: Account, authSession: AuthSession, ctx: SignContext): Promise<AuthSession>;
}
