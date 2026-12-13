import { type SandboxShellRuntimeEnvBuildOptions } from '../../workspace/sandbox-cli/lib/node/runtime/shell-runtime-env.js';
export type ShellRuntimeEnvBuildOptions = Omit<SandboxShellRuntimeEnvBuildOptions, 'brokerEnabled' | 'brokerRuntimeEnabled' | 'platform' | 'defaultBulkThreshold' | 'safeDeleteEnabled'> & {
    safeDeleteEnabled?: boolean;
    /** Explicitly control whether brokered shell products (zsh-macos / toybox / brokered-bin) are injected. */
    brokerRuntimeEnabled?: boolean;
};
export declare const NONINTERACTIVE_PAGER_ENV: {
    readonly GIT_PAGER: "cat";
    readonly HGPAGER: "cat";
    readonly AWS_PAGER: "";
    readonly SYSTEMD_PAGER: "cat";
    readonly PAGER: "cat";
    readonly MANPAGER: "cat";
    readonly LESSHISTFILE: "-";
};
export declare function buildShellRuntimeEnv(baseEnv?: Record<string, string>, options?: ShellRuntimeEnvBuildOptions): Record<string, string>;
