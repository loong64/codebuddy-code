export type SafeDeleteBulkGuardApprovalScope = 'turn';
export declare const MIN_SAFE_DELETE_BULK_THRESHOLD = 1;
export declare const MAX_SAFE_DELETE_BULK_THRESHOLD = 99999;
export declare const SAFE_DELETE_BULK_STATE_DIR_NAME = "codebuddy-safe-delete-bulk";
export interface SafeDeleteSandboxConfig {
    safeDeleteRuntimeEnabled?: boolean;
    safeDeleteBulkThreshold?: number;
    safeDeleteBulkApprovalEnabled?: boolean;
}
export interface SafeDeleteRuntimeConfig {
    enabled: boolean;
    bulkThreshold: number;
    bulkApprovalEnabled?: boolean;
    excludedPaths?: string[];
}
export declare function parseSafeDeleteBulkThreshold(value: unknown): number | undefined;
export declare function requireSafeDeleteBulkThreshold(value: unknown): number;
export interface SafeDeleteBulkGuardContextInput {
    stateRoot: string;
    sessionId: string;
    toolCallId: string;
    threshold: number;
    conversationRequestId?: string;
}
export interface SafeDeleteBulkGuardContext extends SafeDeleteBulkGuardContextInput {
    requestId: string;
    sessionHash: string;
    sessionDir: string;
    statePath: string;
}
export interface SafeDeleteBulkGuardConfirmPayload {
    count: number;
    threshold: number;
    scope: SafeDeleteBulkGuardApprovalScope;
    targets: string[];
    targetCount: number;
}
export type SafeDeleteBulkGuardRejectedPayload = SafeDeleteBulkGuardConfirmPayload;
export type SafeDeleteBulkGuardDecision = {
    kind: 'allow';
} | {
    kind: 'confirmRequired';
    payload: SafeDeleteBulkGuardConfirmPayload;
} | {
    kind: 'rejected';
    payload: SafeDeleteBulkGuardRejectedPayload;
};
export interface SafeDeleteBulkGuardRequestState {
    count: number;
    updatedAt: number;
}
export interface SafeDeleteBulkGuardToolApprovalState {
    approved: boolean;
    updatedAt: number;
}
export interface SafeDeleteBulkGuardRequestRejectionState {
    rejected: boolean;
    count: number;
    threshold: number;
    targets: string[];
    targetCount: number;
    updatedAt: number;
}
export interface SafeDeleteBulkGuardState {
    requests: Record<string, SafeDeleteBulkGuardRequestState>;
    toolApprovals: Record<string, SafeDeleteBulkGuardToolApprovalState>;
    requestRejections?: Record<string, SafeDeleteBulkGuardRequestRejectionState>;
}
export type SafeDeleteBulkGuardSignal = {
    type: 'confirmRequired';
    payload: SafeDeleteBulkGuardConfirmPayload;
} | {
    type: 'rejected';
    payload: SafeDeleteBulkGuardRejectedPayload;
};
export declare const SAFE_DELETE_BULK_CONFIRM_MARKER = "[safe-delete][SAFE_DELETE_BULK_CONFIRM_REQUIRED]";
export declare const SAFE_DELETE_BULK_ERROR_MARKER = "[safe-delete][SAFE_DELETE_BULK_GUARD_ERROR]";
export declare function formatSafeDeleteBulkConfirmMarker(payload: SafeDeleteBulkGuardConfirmPayload): string;
export declare function parseSafeDeleteBulkConfirmMarker(output: string): SafeDeleteBulkGuardConfirmPayload | undefined;
