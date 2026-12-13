/**
 * safe-delete 沙箱辅助逻辑——从 sandbox-orchestrator.ts 提取的纯函数。
 *
 * 包括：
 * - Windows 回收站路径反解析（$I/$R → 原始路径）
 * - safe-delete fail-closed 审批判定
 * - safe-delete 临时探针噪声过滤
 */
import { type SafeDeleteBulkGuardConfirmPayload } from './safe-delete-bulk-guard.js';
export declare const SAFE_DELETE_FAIL_CLOSED_MARKER_RE: RegExp;
export declare const SAFE_DELETE_BULK_CONFIRM_MARKER_RE: RegExp;
export declare function extractWindowsRecycleBinOriginalPathFromInfoBuffer(buffer: Buffer): string | undefined;
export declare function normalizeWindowsShellPathForAudit(targetPath: string): string;
/**
 * Convert Windows recycle-bin internal artifacts (`$I*` / `$R*`) back to
 * the user-facing delete target when the original command is available.
 */
export declare function resolveWindowsRecycleBinAuditPath(record: {
    path: string;
    command?: string;
}, fallbackCommand?: string, fallbackOutput?: string): string | undefined;
interface SafeDeleteShellResultLike {
    stdout?: string;
    stderr?: string;
}
/**
 * 过滤 safe-delete 临时探针噪声——rm / python safe-delete 场景下，
 * 回收站内部路径和临时目录写入不应触发用户审批。
 */
export declare function filterSafeDeleteTempProbeNoise<T extends {
    path: string;
}>(actionableFileBlocks: T[], command: string, sandboxResult: SafeDeleteShellResultLike): T[];
export declare function matchesSafeDeleteEscalationCommand(command: string): boolean;
/**
 * 判定是否应触发 safe-delete fail-closed 审批。
 *
 * 仅在无结构化拦截记录（attribution=error）但 stderr/stdout 命中
 * safe-delete fail-closed 标记时触发。
 */
export declare function shouldEscalateSafeDeleteFailClosed(command: string, sandboxResult: SafeDeleteShellResultLike, actionableFileBlockCount: number): boolean;
export type SafeDeleteBulkConfirmInfo = SafeDeleteBulkGuardConfirmPayload;
export declare function parseSafeDeleteBulkConfirmInfo(output: string): SafeDeleteBulkConfirmInfo | undefined;
export declare function shouldEscalateSafeDeleteBulkConfirm(command: string, sandboxResult: SafeDeleteShellResultLike, actionableFileBlockCount: number): SafeDeleteBulkConfirmInfo | undefined;
export {};
