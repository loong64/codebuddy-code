import { RestOperations } from '@celljs/http';
import { AuthenticationManager, type AuthSession } from '../../workspace/authentication/lib/common/index.js';
import { type ProductConfiguration, ProductConfigurationContext, ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger, ManagedOtelConfigSource, type ManagedOtelResolution } from '../../workspace/telemetry/lib/common/index.js';
import { type ITuiModeService } from '../cli/tui-mode-service';
import { ConsoleManager } from '../console/console-protocol';
interface ManagedOtelRequestIdentity {
    readonly key: string;
    /** Explicit only for run-plane identity; bootstrap requests retain the existing interceptor path. */
    readonly headers?: Record<string, string>;
}
export declare function resolveManagedOtelRunScope(): string | undefined;
export declare function resolveManagedOtelRequestIdentity(session: AuthSession | undefined): ManagedOtelRequestIdentity | undefined;
export declare class CliManagedOtelConfigSource implements ManagedOtelConfigSource {
    protected readonly restOperations: RestOperations;
    protected readonly productManager: ProductManager;
    protected readonly executionContext?: ProductConfigurationContext;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly logger: Logger;
    protected readonly tuiModeService?: ITuiModeService;
    protected readonly consoleManager?: ConsoleManager;
    private readonly changed;
    readonly onDidChange: import("@celljs/core").Event<void>;
    private subscriptions;
    private started;
    private disposed;
    private announced;
    private configuration?;
    private scope?;
    private identity?;
    private generation;
    private result?;
    private pending?;
    private controller?;
    private timer?;
    private failures;
    private identityKey;
    currentIdentityKey(): string | undefined;
    private start;
    private update;
    private apply;
    private refresh;
    resolve(configuration: ProductConfiguration): Promise<ManagedOtelResolution>;
    private resolveCurrent;
    private fetch;
    private scheduleRetry;
    dispose(): void;
}
export {};
