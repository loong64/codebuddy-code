import type { SandboxRuntimeKitPaths } from './runtime-kit-paths.js';
export interface LanguageShimEnvOptions {
    onNodeOptionsShim?: (value: string) => void;
    nodeShimEnabled?: boolean;
    pythonShimEnabled?: boolean;
    sessionId?: string;
    conversationRequestId?: string;
    toolCallId?: string;
}
export declare function injectNodeShimEnv(env: Record<string, string>, runtimePaths: Pick<SandboxRuntimeKitPaths, 'nodeShimPath'>, onNodeOptionsShim?: (value: string) => void): void;
export declare function injectPythonShimEnv(env: Record<string, string>, runtimePaths: Pick<SandboxRuntimeKitPaths, 'shimDir'>): void;
export declare function injectLanguageShimEnv(env: Record<string, string>, runtimePaths: Pick<SandboxRuntimeKitPaths, 'shimDir' | 'nodeShimPath'>, options?: LanguageShimEnvOptions): void;
