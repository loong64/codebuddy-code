import { type SafeDeleteBulkGuardApprovalScope, type SafeDeleteBulkGuardConfirmPayload, type SafeDeleteBulkGuardContext, type SafeDeleteBulkGuardContextInput, type SafeDeleteBulkGuardDecision, type SafeDeleteBulkGuardSignal } from './safe-delete-bulk-guard.js';
export interface SafeDeleteBulkGuardClientOptions {
    platform?: NodeJS.Platform;
    helperPath?: string;
    fallbackPaths?: readonly string[];
    env?: NodeJS.ProcessEnv;
}
export interface SafeDeleteBulkGuardClient {
    createContext(input: SafeDeleteBulkGuardContextInput): SafeDeleteBulkGuardContext;
    check(context: SafeDeleteBulkGuardContext, targets: readonly string[]): SafeDeleteBulkGuardDecision;
    approve(context: SafeDeleteBulkGuardContext, scope?: SafeDeleteBulkGuardApprovalScope): void;
    reject(context: SafeDeleteBulkGuardContext, payload: SafeDeleteBulkGuardConfirmPayload): void;
}
export declare function createSafeDeleteBulkGuardClient(options?: SafeDeleteBulkGuardClientOptions): SafeDeleteBulkGuardClient;
/**
 * 从 side-channel 信号文件读取 bulk-guard 决策结果。
 *
 * 返回 undefined 表示无信号（guard 未触发 / 文件不存在）。
 * 读取后自动删除信号文件，防止后续 tool call 误读到陈旧信号。
 */
export declare function readBulkGuardSignalFile(context: SafeDeleteBulkGuardContext): SafeDeleteBulkGuardSignal | undefined;
