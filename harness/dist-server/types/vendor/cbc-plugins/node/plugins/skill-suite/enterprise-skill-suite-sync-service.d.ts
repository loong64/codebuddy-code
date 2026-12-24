import { SettingsManager } from '../../../../../node/settings/settings-protocol.js';
import { ProductManager } from '../../../../../workspace/product/lib/common/index.js';
import { Logger } from '../../../../../workspace/telemetry/lib/common/index.js';
import { type PluginPolicyService } from '../plugin-policy-service';
import { PluginManager } from '../plugin-protocol';
import { type EnterpriseSkillSuiteHost, type EnterpriseSkillSuiteSession, type EnterpriseSkillSuiteSyncHandle, type SkillSuiteCloudRepo } from './contract';
import { EnterpriseMarketplaceProviderRegistry } from './marketplace-provider-registry';
import { EnterpriseSkillSuiteStateStore } from './state-store';
export declare class EnterpriseSkillSuiteSyncService implements EnterpriseSkillSuiteSyncHandle {
    protected readonly host?: EnterpriseSkillSuiteHost;
    protected readonly pluginPolicyService: PluginPolicyService;
    protected readonly pluginManager: PluginManager;
    protected readonly settingsManager: SettingsManager;
    protected readonly productManager?: ProductManager;
    protected readonly providerRegistry: EnterpriseMarketplaceProviderRegistry;
    protected readonly logger: Logger;
    private started;
    private sessionSubscription?;
    private repo?;
    private stateStore?;
    private generation;
    private queue;
    private activeSession;
    private activeIdentityKey;
    private activePersisted;
    private prefetchedCustomItems?;
    protected getRepo(): SkillSuiteCloudRepo;
    protected getStateStore(): EnterpriseSkillSuiteStateStore;
    protected getBuiltinCacheRoot(): string;
    protected getMarketplaceSourceCacheRoot(): string;
    private isEnabled;
    /**
     * Starts non-blocking background sync and subscribes to enterprise session changes.
     * Safe to call multiple times; never blocks CLI startup.
     */
    start(): void;
    dispose(): void;
    /** Enqueues a background sync for the given session; returns a promise for test observability. */
    scheduleSync(session: EnterpriseSkillSuiteSession | undefined): Promise<void>;
    /** Waits for currently enqueued sync work to settle (primarily for tests). */
    waitForIdle(): Promise<void>;
    recordUserUninstall(pluginIds: readonly string[]): Promise<void>;
    recordUserInstall(pluginIds: readonly string[], autoEnabled: boolean): Promise<void>;
    recordUserDisable(pluginIds: readonly string[]): Promise<void>;
    recordUserEnable(pluginIds: readonly string[]): Promise<void>;
    private mutateUserSuppression;
    private isCurrent;
    private publishPolicies;
    private clearPublishedPolicies;
    private ensureProviderRegistered;
    private runSync;
    private handleDisabled;
    private handleSyncSuccess;
    private ensureProviderMarketplaceReady;
    private isManagedMarketplaceCachePath;
    private addOrUpdateMarketplace;
    private removeMarketplaceSafe;
    private createMarketplaceSourceOps;
    private drainPendingUninstalls;
}
