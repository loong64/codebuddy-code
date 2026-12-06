import { AuthenticationManager } from '@genie/authentication';
import { ClientInfoProvider, ProductConfigurationContext } from '@genie/product';
import { Workspace } from '@genie/runtime';
import { Logger, ResourceAttributes, ResourcesProvider } from '@genie/telemetry';
export declare class CliResourcesProvider implements ResourcesProvider {
    protected clientInfoProvider: ClientInfoProvider;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly workspace: Workspace;
    protected readonly logger?: Logger;
    protected readonly executionContext?: ProductConfigurationContext;
    provide(): Promise<ResourceAttributes>;
}
