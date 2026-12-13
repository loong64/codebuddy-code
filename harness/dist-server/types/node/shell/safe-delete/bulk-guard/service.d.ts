import type { SafeDeleteBulkGuardApprovalScope, SafeDeleteBulkGuardConfirmPayload, SafeDeleteBulkGuardContext, SafeDeleteBulkGuardContextInput, SafeDeleteBulkGuardDecision } from '../../../../workspace/sandbox-cli/lib/node/safe-delete/safe-delete-bulk-guard.js';
import { readBulkGuardSignalFile } from '../../../../workspace/sandbox-cli/lib/node/safe-delete/safe-delete-bulk-guard-client.js';
export declare function createSafeDeleteBulkGuardContext(input: SafeDeleteBulkGuardContextInput): SafeDeleteBulkGuardContext;
export declare function checkSafeDeleteBulkGuard(context: SafeDeleteBulkGuardContext, targets: readonly string[]): SafeDeleteBulkGuardDecision;
export declare function approveSafeDeleteBulkGuard(context: SafeDeleteBulkGuardContext, scope?: SafeDeleteBulkGuardApprovalScope): void;
export declare function rejectSafeDeleteBulkGuard(context: SafeDeleteBulkGuardContext, payload: SafeDeleteBulkGuardConfirmPayload): void;
export { readBulkGuardSignalFile };
