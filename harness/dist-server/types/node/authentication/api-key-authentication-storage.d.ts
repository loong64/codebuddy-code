import { AuthenticationStorage, AuthSession } from '../../workspace/authentication/lib/common/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { Subject } from 'rxjs';
import { SettingsManager } from '../settings';
export declare class ApiKeyAuthenticationStorageImpl implements AuthenticationStorage {
    protected readonly productManager: ProductManager;
    protected readonly settingsManager: SettingsManager;
    storeSessionSubject: Subject<AuthSession | undefined>;
    protected getEnvironment(): NodeJS.ProcessEnv;
    priority(): Promise<number>;
    private getApiKey;
    store(session: AuthSession): Promise<void>;
    restore(): Promise<AuthSession | undefined>;
    clean(): Promise<void>;
    private getUserId;
    private getUsername;
}
