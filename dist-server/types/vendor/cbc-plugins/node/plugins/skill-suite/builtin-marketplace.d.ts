import type { MarketplaceConfig } from '@genie/product';
import type { BuiltinMarketplace, SkillSuiteSyncBuiltin } from './contract';
export type BuiltinMarketplaceSource = {
    readonly kind: 'verified';
    readonly name: string;
    readonly url: string;
    readonly sha256: string;
    readonly size: number;
} | {
    readonly kind: 'url-only';
    readonly name: string;
    readonly url: string;
};
export interface BuiltinMarketplacePlan {
    readonly desired: readonly BuiltinMarketplaceSource[];
    readonly removed: readonly string[];
    readonly nextLastGood: readonly BuiltinMarketplace[];
}
export interface BuiltinMarketplaceLogger {
    info(message: string, ...args: unknown[]): void;
    warn(message: string, ...args: unknown[]): void;
}
export interface BuiltinMarketplaceReconcileDeps {
    readonly cacheRoot: string;
    readonly logger: BuiltinMarketplaceLogger;
    readonly download?: (url: string, name: string) => Promise<Response>;
    readonly extract?: (zipPath: string, targetDir: string) => Promise<void>;
    readonly addMarketplace: (source: string, expectedName: string) => Promise<{
        success: boolean;
        marketplaceName?: string;
        error?: string;
    }>;
    readonly removeMarketplace: (marketplaceName: string) => Promise<{
        success: boolean;
        error?: string;
    }>;
}
/**
 * 3-level fallback plan for enterprise-managed builtin marketplaces:
 *  1) sync.builtin.marketplaces (verified zip with sha256)
 *  2) persisted lastGood verified zip (for markets still in managed_marketplaces)
 *  3) product config builtInMarketplaces url-only fallback
 */
export declare function resolveBuiltinMarketplacePlan(builtin: SkillSuiteSyncBuiltin, lastGood: readonly BuiltinMarketplace[], configFallback?: MarketplaceConfig): BuiltinMarketplacePlan;
export declare function reconcileBuiltinMarketplaces(deps: BuiltinMarketplaceReconcileDeps, identityKey: string, plan: BuiltinMarketplacePlan, isCurrent: () => boolean): Promise<void>;
//# sourceMappingURL=builtin-marketplace.d.ts.map