export interface SandboxFilesystemConfig {
    denyRead: string[];
    allowWrite: string[];
    denyWrite: string[];
}
/**
 * Expand Windows directory rules to cover the whole subtree while preserving
 * the original rule and leaving non-Windows paths unchanged.
 */
export declare function expandWindowsNativeDirectoryGlobs(paths: readonly string[] | undefined, platform?: NodeJS.Platform): string[];
