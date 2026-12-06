import type { Session } from './session-protocol';
export interface PendingModelCompactRequest {
    requestId: string;
    toolCallId?: string;
    requestedAt: number;
    compactionCount: number;
}
export declare function getPendingModelCompactRequest(session: Session, requestOwner: object): PendingModelCompactRequest | undefined;
export declare function registerPendingModelCompactRequest(session: Session, requestOwner: object, request: PendingModelCompactRequest): PendingModelCompactRequest;
export declare function takePendingModelCompactRequest(session: Session, requestOwner: object): PendingModelCompactRequest | undefined;
export declare function clearPendingModelCompactRequests(session: Session): void;
//# sourceMappingURL=model-compact-request-registry.d.ts.map