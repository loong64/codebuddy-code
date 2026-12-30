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
/** 原生注入和 Shell shim 共用调用身份及批量审批开关。 */
export declare function injectSafeDeleteContextEnv(env: Record<string, string>, options: SafeDeleteEnvBuildOptions): void;
type MacRuntimeCleanupPaths = Pick<SandboxShellRuntimePaths, 'shimDir'>;
export declare function clearMacSafeDeleteEnv(env: Record<string, string>, runtimePaths?: MacRuntimeCleanupPaths): void;
export declare function clearMacLanguageShimEnv(env: Record<string, string>, runtimePaths?: MacRuntimeCleanupPaths): void;
export declare function clearMacRuntimeEnv(env: Record<string, string>, runtimePaths?: MacRuntimeCleanupPaths): void;
export declare function injectSafeDeleteEnv(env: Record<string, string>, runtimePaths: SandboxShellRuntimePaths, options: SafeDeleteEnvBuildOptions): void;
export {};
