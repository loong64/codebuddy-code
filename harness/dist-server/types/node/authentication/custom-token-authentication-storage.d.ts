import { AuthSession, CustomTokenAuthenticationStorageImpl } from '../../workspace/authentication/lib/common/index.js';
import { ApiKeyHelperProductProvider, ProductEnvService } from '../product/index.js';
export declare const CustomTokenAuthenticationStorage: unique symbol;
export declare class CliCustomTokenAuthenticationStorageImpl extends CustomTokenAuthenticationStorageImpl {
    protected getEnvironment(): NodeJS.ProcessEnv;
    protected readonly productEnvService: ProductEnvService;
    protected readonly apiKeyHelperProductProvider: ApiKeyHelperProductProvider;
    protected getSettingsPaths(): readonly string[] | undefined;
    priority(): Promise<number>;
    restore(): Promise<AuthSession | undefined>;
}
