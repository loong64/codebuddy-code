import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { ClientInfoProvider, ProductConfigurationContext } from '../../workspace/product/lib/common/index.js';
import { Workspace } from '../../workspace/runtime/lib/common/index.js';
import { Logger, ResourceAttributes, ResourcesProvider } from '../../workspace/telemetry/lib/common/index.js';
export declare class CliResourcesProvider implements ResourcesProvider {
    protected clientInfoProvider: ClientInfoProvider;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly workspace: Workspace;
    protected readonly logger?: Logger;
    protected readonly executionContext?: ProductConfigurationContext;
    provide(): Promise<ResourceAttributes>;
}
