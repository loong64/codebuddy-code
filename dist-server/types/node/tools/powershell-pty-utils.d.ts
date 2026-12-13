export declare const WINDOWS_CONPTY_MIN_BUILD = 18309;
export declare const POWERSHELL_USE_PTY_ENV = "CODEBUDDY_POWERSHELL_USE_PTY";
export declare function getWindowsBuildNumber(release?: string): number;
export declare function shouldUsePowerShellConpty(windows: boolean, envValue?: string | undefined, windowsBuildNumber?: number): boolean;
export declare function redactPowerShellCommand(command: string): string;
export declare function wrapPowerShellCommandForExitCode(command: string): string;
export declare function splitCompletePowerShellPtyOutput(input: string): {
    complete: string;
    pending: string;
};
export interface PowerShellEnvOptions {
    /** Plugin `bin/` directories from `PluginManager.getPluginBinPaths()`. */
    pluginBinPaths?: readonly string[];
    /** Directories prepended ahead of plugin/shell prepend paths (e.g. safe-delete bin dir). */
    leadingPaths?: readonly string[];
}
export declare function getPowerShellConptyPathEntries(extraPaths?: string | undefined, envPath?: string | undefined, systemRoot?: string, nvmSymlink?: string | undefined, options?: PowerShellEnvOptions): string[];
/**
 * 构造 PowerShell 运行时增量环境变量（仅含 PowerShell 需要的补丁键：Windows 原生 `;`
 * 分隔 `PATH`/`Path`/`path`、`PATHEXT` 保底与 `.NET` UTF-8 开关）。
 *
 * 刻意不复用依赖 `getShellConfiguration()` 的 `buildPluginPathEnv`：装有 Git Bash 的
 * Windows 机器上，后者会把 `PATH` 转成 `/c/...:` 冒号串，直接瘫痪 PowerShell 命令查找。
 */
export declare function buildPowerShellRuntimeEnvOverlay(baseEnv?: NodeJS.ProcessEnv, options?: PowerShellEnvOptions): Record<string, string>;
export declare function buildPowerShellConptyEnv(baseEnv?: NodeJS.ProcessEnv, options?: PowerShellEnvOptions): Record<string, string | undefined>;
export declare function formatPowerShellConptyCommand(command: string): string;
