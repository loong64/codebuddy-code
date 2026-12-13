import { normalizeWindowsCommandForPosixEval, type SandboxShellRuntimePosixCommandOptions } from '../../workspace/sandbox-cli/lib/node/runtime/shell-runtime-bootstrap.js';
export type ShellRuntimePosixCommandOptions = Omit<SandboxShellRuntimePosixCommandOptions, 'safeDeleteBootstrap' | 'environmentParts' | 'localeBootstrap'> & {
    onEnvFileReadError?: (envFile: string, error: unknown) => void;
    /** The environment the command starts with; the prepended directories and the env file are read from it. */
    env?: Readonly<Record<string, string | undefined>>;
};
export declare function buildShellRuntimePosixCommand(options: ShellRuntimePosixCommandOptions): string;
export { normalizeWindowsCommandForPosixEval };
