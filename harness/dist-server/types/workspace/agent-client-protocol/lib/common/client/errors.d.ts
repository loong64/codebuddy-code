/**
 * Custom error classes for Streamable HTTP ACP Client
 */
/**
 * Base error class for all ACP client errors
 */
export declare class ACPClientError extends Error {
    readonly code: string;
    constructor(message: string, code: string, cause?: Error);
}
/**
 * Error thrown when connection fails
 */
export declare class ConnectionError extends ACPClientError {
    constructor(message: string, cause?: Error);
}
/**
 * Error thrown when initialization fails
 */
export declare class InitializationError extends ACPClientError {
    constructor(message: string, cause?: Error);
}
/**
 * Error thrown for session-related failures
 */
export declare class SessionError extends ACPClientError {
    readonly sessionId?: string;
    /**
     * Agent ID associated with the failed session operation.
     * Available when session/new fails after agent creation + connection established.
     * Can be used with `retryNewSession()` to recover from transient failures.
     *
     * @experimental This field is subject to change
     */
    readonly agentId?: string;
    constructor(message: string, sessionId?: string, cause?: Error);
    constructor(message: string, sessionId?: string, agentId?: string, cause?: Error);
}
/**
 * Error thrown when prompt operation fails
 */
export declare class PromptError extends ACPClientError {
    readonly sessionId?: string;
    constructor(message: string, sessionId?: string, cause?: Error);
}
/**
 * Error thrown for permission-related failures
 */
export declare class PermissionError extends ACPClientError {
    readonly requestId?: string;
    constructor(message: string, requestId?: string, cause?: Error);
}
/**
 * Error thrown when an operation times out
 */
export declare class TimeoutError extends ACPClientError {
    readonly operation: string;
    readonly timeoutMs: number;
    constructor(operation: string, timeoutMs: number);
}
/**
 * Error thrown when client is in invalid state for an operation
 */
export declare class InvalidStateError extends ACPClientError {
    readonly currentState: string;
    readonly expectedStates: string[];
    constructor(operation: string, currentState: string, expectedStates: string[]);
}
