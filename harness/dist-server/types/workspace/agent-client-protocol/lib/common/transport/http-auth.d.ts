/** Dynamic bearer-token source for long-lived ACP HTTP transports. */
export interface AcpHttpAuthProvider {
    /** Called before every HTTP request. Implementations may refresh proactively. */
    token(): string | undefined | Promise<string | undefined>;
    /** Called after a 401. The transport retries the rejected request at most once. */
    onUnauthorized?(): void | Promise<void>;
}
/** Structured HTTP failure retained across the ACP transport boundary. */
export declare class AcpHttpError extends Error {
    readonly status: number;
    readonly method: 'GET' | 'POST';
    /** Server-provided reason (JSON-RPC `error.message` / `{ error }`), truncated; never the raw body. */
    readonly detail?: string | undefined;
    readonly name = "AcpHttpError";
    constructor(status: number, method: 'GET' | 'POST', 
    /** Server-provided reason (JSON-RPC `error.message` / `{ error }`), truncated; never the raw body. */
    detail?: string | undefined);
}
/** Credential refresh failed before the request could be retried. */
export declare class AcpAuthRefreshError extends Error {
    readonly name = "AcpAuthRefreshError";
    constructor(cause: unknown);
}
/**
 * The credential itself is unusable: refresh failed, or the gateway still answered 401 after
 * the single refresh-and-replay. Retrying with the same credential source can never succeed,
 * so the GET SSE loop stops on it instead of backing off. Every other GET failure keeps the
 * existing reconnect behavior; POST failures only reject that request.
 */
export declare function isAcpAuthRejected(error: unknown): boolean;
/** Extract a short, structured reason from an error response without keeping the raw body. */
export declare function readAcpHttpErrorDetail(response: Response): Promise<string | undefined>;
/** Resolve the current token while preserving the legacy fixed-token fallback. */
export declare function resolveAcpAuthToken(provider: AcpHttpAuthProvider | undefined, fallback: string | undefined): Promise<string | undefined>;
/**
 * A gateway 401 is rejected before an ACP frame reaches the sandbox, so one replay after
 * credential refresh is safe. All other responses are returned unchanged.
 */
export declare function fetchWithAcpAuthRefresh(request: () => Promise<Response>, provider: AcpHttpAuthProvider | undefined): Promise<Response>;
