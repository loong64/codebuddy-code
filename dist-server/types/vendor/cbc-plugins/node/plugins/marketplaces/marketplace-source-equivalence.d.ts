import { MarketplaceSource } from '../plugin-protocol';
/**
 * Same git repository can be declared as `git@host:org/repo.git`,
 * `ssh://git@host/org/repo.git` or `https://host/org/repo.git` depending on
 * where the declaration was copied from. Treat those as one marketplace
 * instead of reporting a source conflict.
 *
 * Only git repository sources are normalized; every other source type keeps
 * the strict structural comparison.
 */
export declare function isEquivalentMarketplaceSource(left: MarketplaceSource | undefined, right: MarketplaceSource | undefined): boolean;
//# sourceMappingURL=marketplace-source-equivalence.d.ts.map