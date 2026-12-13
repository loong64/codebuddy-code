export interface SandboxShellRuntimePosixCommandOptions {
    command: string;
    shell: string;
    initialParts?: string[];
    normalizeCommand?: (command: string) => string;
    environmentParts?: string[];
    safeDeleteBootstrap?: string;
    localeBootstrap?: string;
    /**
     * Variables whose values must survive `initialParts`, such as a shell
     * snapshot that exports the environment it captured. Their values are kept
     * in shell variables before `initialParts` and exported again after them,
     * with xtrace off in both steps so the values never reach the output.
     */
    preservedEnvNames?: readonly string[];
}
/** Prefix of the shell variables that hold preserved values while `initialParts` run. */
export declare const PRESERVED_ENV_VARIABLE_PREFIX = "__CODEBUDDY_POLICY_";
export declare function buildSandboxShellRuntimePosixCommand(options: SandboxShellRuntimePosixCommandOptions): string;
export declare function normalizeWindowsCommandForPosixEval(command: string): string;
export declare function buildSandboxSafeDeletePosixBootstrap(shell: string): string;
