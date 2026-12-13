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
