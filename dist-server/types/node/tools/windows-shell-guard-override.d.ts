import type { Session } from '../../vendor/cbc-core/node/index.js';
import { PermissionMode } from '../../vendor/cbc-shared/node/index.js';
/**
 * Process switch that lets a fullAccess session run commands the Windows shell guard
 * (`checkBashSecurityWindows`, `checkPowerShellSecurity`) always blocks. Only a host that
 * starts the agent sets it (wb's `windowsShellGuardOff` feature); it is never read from settings.
 */
export declare const ENV_WINDOWS_SHELL_GUARD_OFF = "CODEBUDDY_WINDOWS_SHELL_GUARD_OFF";
/**
 * Whether a guard block may be skipped: the switch is on AND the session runs with full access.
 * Any other mode, including bypassPermissions, keeps the block.
 */
export declare function isWindowsShellGuardOff(permissionMode: PermissionMode | string | undefined, env?: NodeJS.ProcessEnv): boolean;
export declare function formatWindowsShellBlockMessage(result: {
    reason?: string;
    warning?: string;
}): string;
/**
 * Evaluate whether a built-in shell tool call is hard-blocked by the Windows
 * security guard (Codex `Decision::Forbidden` / Claude Code deny-never-prompts).
 */
export declare function getWindowsShellHardBlockMessage(toolName: string, input: unknown, permissionMode: PermissionMode | string | undefined): string | undefined;
/**
 * Cache an explicit hard-block denial on `session` for `callId` so risk review
 * never prompts an Allow card and `executeToolWithHooks` rejects without hooks.
 */
export declare function cacheWindowsShellHardBlockDeny(session: Session | undefined, callId: string | undefined, message: string): void;
