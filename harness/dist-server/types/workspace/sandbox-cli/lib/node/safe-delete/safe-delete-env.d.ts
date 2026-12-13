import type { LanguageShimEnvOptions } from '../runtime/language-shim-env.js';
import { type SandboxShellRuntimePaths } from '../runtime/shell-runtime-paths.js';
export interface SafeDeleteEnvBuildOptions extends LanguageShimEnvOptions {
    defaultBulkThreshold: number;
    enabled?: boolean;
    bulkThreshold?: number;
    bulkApprovalEnabled?: boolean;
    excludedPaths?: readonly string[];
    platform?: NodeJS.Platform;
}
type MacRuntimeCleanupPaths = Pick<SandboxShellRuntimePaths, 'shimDir'>;
export declare function clearMacSafeDeleteEnv(env: Record<string, string>, runtimePaths?: MacRuntimeCleanupPaths): void;
export declare function clearMacLanguageShimEnv(env: Record<string, string>, runtimePaths?: MacRuntimeCleanupPaths): void;
export declare function clearMacRuntimeEnv(env: Record<string, string>, runtimePaths?: MacRuntimeCleanupPaths): void;
export declare function injectSafeDeleteEnv(env: Record<string, string>, runtimePaths: SandboxShellRuntimePaths, options: SafeDeleteEnvBuildOptions): void;
export {};
