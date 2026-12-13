import { canAccess, canExecute, expandAsarUnpackedCandidates, type SandboxRuntimeKitPaths } from './runtime-kit-paths.js';
export interface SandboxShellRuntimePaths extends SandboxRuntimeKitPaths {
    genieTrashDir?: string;
}
export { canAccess, canExecute, expandAsarUnpackedCandidates, };
export { verifyRuntimeResources } from './runtime-kit-paths.js';
export declare function __resetSandboxShellRuntimePathsCacheForTest(): void;
export declare function resolveGenieTrashDir(shimDir: string | undefined, rootPath: string, resolveFrom?: string): string | undefined;
export declare function resolveSandboxShellRuntimePaths(rootPath: string, resolveFrom?: string): SandboxShellRuntimePaths | undefined;
export declare function resolveSandboxShellRuntimeReadOnlyRoots(runtimePaths: SandboxShellRuntimePaths | undefined): string[];
