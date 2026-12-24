import { type MarketplaceProvider, type MarketplaceProviders } from '../marketplace-provider';
import { type CustomSuite, type EnterpriseSkillSuiteSession, type SkillSuiteCloudRepo, type SkillSuiteDistribution } from './contract';
export interface SkillSuiteCatalogEntry {
    readonly suite_id: string;
    readonly name: string;
    readonly display_name: string;
    readonly zip_sha256: string;
    readonly version?: string;
    readonly distribution: SkillSuiteDistribution;
}
export interface EnterpriseSuiteProviderHost {
    getRepo(): SkillSuiteCloudRepo;
    getSession(): EnterpriseSkillSuiteSession | undefined;
    /** Optional prefetched items from the current in-flight sync round to avoid duplicate HTTP calls. */
    getPrefetchedItems?(identityKey: string, marketplaceName: string): readonly CustomSuite[] | undefined;
}
export declare function readSkillSuiteCatalogSnapshot(metadata: Record<string, unknown> | undefined, marketplaceName: string, identityKey: string): SkillSuiteCatalogEntry[] | undefined;
export declare function createEnterpriseSuiteMarketplaceProvider(marketplaceName: string, host: EnterpriseSuiteProviderHost): MarketplaceProvider;
/**
 * Dynamic MarketplaceProviders registry bound in standalone CLI container.
 *
 * Keeps ZERO @Autowired own properties and zero string-keyed methods so `Object.hasOwn(providers, id)`
 * in `requireMarketplaceProvider` strictly matches only registered provider entries.
 */
export declare class EnterpriseMarketplaceProviderRegistry implements MarketplaceProviders {
    readonly [providerId: string]: MarketplaceProvider;
}
export declare function registerEnterpriseMarketplaceProvider(registry: EnterpriseMarketplaceProviderRegistry, marketplaceName: string, provider: MarketplaceProvider): void;
export declare function unregisterEnterpriseMarketplaceProvider(registry: EnterpriseMarketplaceProviderRegistry, marketplaceName: string): void;
export declare function hasEnterpriseMarketplaceProvider(registry: EnterpriseMarketplaceProviderRegistry, marketplaceName: string): boolean;
//# sourceMappingURL=marketplace-provider-registry.d.ts.map