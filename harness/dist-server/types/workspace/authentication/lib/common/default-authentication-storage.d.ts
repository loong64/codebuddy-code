import { Subject } from 'rxjs';
import { AuthenticationStorage, AuthSession } from './authentication-protocol.js';
export declare class DefaultAuthenticationStorage implements AuthenticationStorage {
    storeSessionSubject: Subject<AuthSession | undefined>;
    protected session: AuthSession | undefined;
    priority(): Promise<number>;
    store(session: AuthSession): Promise<void>;
    restore(): Promise<AuthSession | undefined>;
    clean(): Promise<void>;
}
