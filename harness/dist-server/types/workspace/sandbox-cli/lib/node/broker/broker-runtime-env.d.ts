import type { SandboxRuntimeKitPaths } from '../runtime/runtime-kit-paths.js';
export interface SandboxBrokerEnvOptions {
    platform?: NodeJS.Platform;
    sessionId?: string;
    toolCallId?: string;
    brokerTraceId?: string;
    brokerIpcAddress?: string;
    brokerCapability?: string;
    brokerExecutionAttemptId?: string;
    brokerRuntime?: string;
    brokerHostFileOperationCommand?: string;
    brokerFileTokenOperationCommand?: string;
    brokerProgramPolicyCommand?: string;
}
/** 重置父执行身份及端点，保留超时、命令和 helper 等配置。 */
export declare function clearInheritedSandboxBrokerExecutionEnv(env: Record<string, string | undefined>, platform?: NodeJS.Platform): void;
/** shell 沿用主干行为：运行时路径由本次解析结果重新注入。 */
export declare function clearInheritedSandboxBrokerEnv(env: Record<string, string | undefined>, platform?: NodeJS.Platform): void;
export declare function injectSandboxBrokerConnectionEnv(env: Record<string, string>, options: SandboxBrokerEnvOptions | undefined): boolean;
export declare function injectSandboxBrokerRuntimeProductEnv(env: Record<string, string>, runtimePaths: SandboxRuntimeKitPaths, platform?: NodeJS.Platform): void;
