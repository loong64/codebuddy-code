import { Logger } from '@celljs/core';
import { ProductConfiguration, ProductProvider, ProductProviderContext } from '../../workspace/product/lib/common/index.js';
import { CliSettingSourcesProvider, SettingsManager } from '../settings';
export declare class SettingsEndpointProductProvider implements ProductProvider {
    priority: number;
    protected lastConfig: ProductConfiguration;
    /** TTL cache to avoid redundant file reads during rapid sync cycles */
    private cachedConfig;
    private cachedAt;
    private cachedEnv;
    private static readonly CACHE_TTL_MS;
    protected readonly settingsManager: SettingsManager;
    protected readonly cliSettingSourcesProvider: CliSettingSourcesProvider;
    protected readonly logger: Logger;
    init(): void;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
    private generateConfig;
    /** 当前生效的 setting scopes，仅用于日志；取不到不影响主流程。 */
    private resolveSettingScopes;
}
