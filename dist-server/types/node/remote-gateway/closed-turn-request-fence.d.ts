/** Browser-safe request fence shared by the bus authority and its ACP projection. */
export declare const MAX_CLOSED_TURN_REQUESTS = 4096;
export declare class ClosedTurnRequestFence {
    private readonly capacity;
    private readonly closed;
    constructor(capacity?: number);
    close(sessionId: string, requestId: string | undefined): void;
    has(sessionId: string, requestId: string | undefined): boolean;
    clearSession(sessionId: string): void;
}
export interface TurnRequestUpdate {
    sessionUpdate?: unknown;
    status?: unknown;
    _meta?: unknown;
}
export declare function turnRequestId(update: TurnRequestUpdate): string | undefined;
/** Terminal tool results remain deliverable; they do not announce new work. */
export declare function isTurnRequestActivity(update: TurnRequestUpdate): boolean;
