import { type MarketplaceSource } from '../plugin-protocol';
export interface MarketplaceSourceBinding {
    readonly name: string;
    readonly source: string;
}
export interface MarketplaceSourceOps {
    getMarketplaceNames(): Promise<string[]>;
    addOrRefreshMarketplace(source: string, name: string): Promise<{
        success: boolean;
        error?: string;
    }>;
    removeMarketplace(name: string): Promise<{
        success: boolean;
        error?: string;
    }>;
    setMarketplaceDeclaration(name: string, source: MarketplaceSource | undefined): Promise<{
        success: boolean;
        error?: string;
    }>;
}
export interface MarketplaceSourceReconcileContext {
    readonly ops: MarketplaceSourceOps;
    readonly owned: Set<string>;
    readonly isCurrent: () => boolean;
    readonly persist: () => Promise<boolean>;
    readonly logger: {
        info(message: string, ...args: unknown[]): void;
        warn(message: string, ...args: unknown[]): void;
    };
    /** Per-identity cache root used to materialize verified remote zip/http marketplaces locally via fetchSafeDownload. */
    readonly cacheRoot?: string;
    readonly identityKey?: string;
    readonly download?: (url: string, name: string) => Promise<Response>;
    readonly extract?: (zipPath: string, targetDir: string) => Promise<void>;
}
export type ValidatedRemoteMarketplaceSource = {
    readonly kind: 'github';
    readonly source: string;
    readonly declaration: MarketplaceSource;
} | {
    readonly kind: 'git';
    readonly source: string;
    readonly declaration: MarketplaceSource;
} | {
    readonly kind: 'zip';
    readonly source: string;
} | {
    readonly kind: 'http';
    readonly source: string;
};
/** Redacts raw marketplace_source strings and URL-embedded credentials/query tokens from logs. */
export declare function redactMarketplaceSourceText(text: string | undefined, source?: string): string;
/**
 * Validates a cloud-supplied `marketplace_source` fail-closed before any outbound request or
 * settings mutation. Only permits:
 *   1) GitHub shorthand `owner/repo` (no `.`/`..` segments)
 *   2) Public `https://` URLs passing `assertSafeDownloadDestination` (https-only, no URL
 *      credentials, no loopback/private/link-local/cloud-metadata literal or DNS-resolved IPs)
 *
 * Explicitly rejects `http://`, local filesystem paths, `file://`, `git://`, `ssh://`, `git@`,
 * `npm:`, `pip:`, `provider:`, leading `-` (git arg injection), and whitespace/control chars.
 */
export declare function validateSafeRemoteMarketplaceSource(rawSource: string, name: string): Promise<ValidatedRemoteMarketplaceSource>;
/**
 * Synchronously maps a validated safe remote `marketplace_source` string into a typed
 * `MarketplaceSource` declaration (does not perform DNS resolution; callers ingesting untrusted
 * cloud data MUST run `validateSafeRemoteMarketplaceSource` first).
 */
export declare function toMarketplaceDeclarationSource(rawSource: string): MarketplaceSource;
export declare function reconcileMarketplaceSources(ctx: MarketplaceSourceReconcileContext, bindings: readonly MarketplaceSourceBinding[]): Promise<void>;
//# sourceMappingURL=marketplace-source.d.ts.map