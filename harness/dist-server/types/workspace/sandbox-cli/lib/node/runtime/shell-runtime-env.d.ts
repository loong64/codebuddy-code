import { type SandboxBrokerEnvOptions } from '../broker/broker-runtime-env.js';
import { type SafeDeleteEnvBuildOptions } from '../safe-delete/safe-delete-env.js';
import type { SandboxShellRuntimePaths } from './shell-runtime-paths.js';
export type SandboxShellRuntimeEnvBuildOptions = Omit<SafeDeleteEnvBuildOptions, 'enabled'> & SandboxBrokerEnvOptions & {
    onNodeOptionsShim?: (value: string) => void;
    safeDeleteEnabled: boolean;
    brokerEnabled?: boolean;
    brokerRuntimeEnabled?: boolean;
    /** 沿用本次执行的后端判定；macOS 原生注入接管 Shell/语言文件拦截。 */
    macosInjection?: boolean;
    windowsNativeDelete?: boolean;
    /** 已挂载的会话副本必须走原生文件 Hook，不能让 Shell 委托宿主直接删除。 */
    sessionVfs?: boolean;
    /** Center Broker 统一维护批量预检与实际删除配额。 */
    brokerBulkDeleteSupported?: boolean;
    platform?: NodeJS.Platform;
};
export declare function buildSandboxShellRuntimeEnv(baseEnv: Record<string, string> | undefined, runtimePaths: SandboxShellRuntimePaths | undefined, options: SandboxShellRuntimeEnvBuildOptions): Record<string, string>;
