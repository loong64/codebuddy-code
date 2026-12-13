type TryLayoutLock = () => Promise<(() => Promise<void>) | undefined>;
/** Reserve a private child so empty-directory cleanup cannot prune the install parent. */
export declare function reservePluginCacheStagingDirectory(stagingPath: string, tryLayoutLock: TryLayoutLock): Promise<void>;
/** A single non-recursive rmdir checks emptiness at the instant of removal. */
export declare function removeDirectoryIfEmpty(directory: string): Promise<void>;
export declare function pruneEmptyPluginCacheParents(parents: string[], tryLayoutLock: TryLayoutLock): Promise<void>;
export {};
//# sourceMappingURL=plugin-cache-layout.d.ts.map