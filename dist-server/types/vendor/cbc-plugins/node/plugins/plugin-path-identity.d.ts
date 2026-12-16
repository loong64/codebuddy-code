/**
 * Platform-aware plugin install-path identity and snapshot staleness checks (#206357).
 *
 * Mirrors Codex's `active_plugin_root != plugin.root` validation so cross-container
 * or cross-process upgrades in `installed_plugins.json` are detected directly from
 * committed installation identity rather than in-memory invalidation state.
 */
export interface PluginInstallIdentity {
    readonly installedPath?: string;
    readonly version?: string;
}
export interface PluginSnapshotIdentityEntry extends PluginInstallIdentity {
    readonly name: string;
    readonly marketplaceName: string;
    readonly status?: string;
    readonly installScope?: string;
    readonly settings?: {
        readonly agent?: unknown;
    };
}
/** Normalize an install directory path for platform-aware equality (win32/darwin case-insensitive). */
export declare function normalizePluginInstallPath(installedPath: string, platform?: NodeJS.Platform): string;
/** True when two install paths denote the same directory, or either side is unknown. */
export declare function isSamePluginInstallPath(a: string | undefined, b: string | undefined, platform?: NodeJS.Platform): boolean;
/** True when two plugin records denote the same installed root and version. */
export declare function isSamePluginInstallation(a: PluginInstallIdentity | undefined, b: PluginInstallIdentity | undefined, platform?: NodeJS.Platform): boolean;
/**
 * Return sorted plugin IDs whose mounted snapshot lags behind the committed
 * enabled registry: either a mounted plugin moved to a different `(installedPath, version)`
 * or an enabled plugin materialized after mount.
 */
export declare function findStalePluginIds(snapshot: readonly {
    readonly plugin: PluginSnapshotIdentityEntry;
}[], committed: readonly PluginSnapshotIdentityEntry[], options?: {
    readonly platform?: NodeJS.Platform;
    readonly suppressedIds?: ReadonlySet<string>;
    readonly capabilityRootPaths?: readonly string[];
}): readonly string[];
//# sourceMappingURL=plugin-path-identity.d.ts.map