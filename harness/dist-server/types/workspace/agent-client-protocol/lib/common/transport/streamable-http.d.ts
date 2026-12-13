import type { Stream } from '@agentclientprotocol/sdk/unstable' with { 'resolution-mode': 'import' };
import { type AcpHttpAuthProvider } from './http-auth.js';
import { type AcpTransportDiagContext } from './transport-diagnostics.js';
type StreamMessage = Stream extends {
    readable: ReadableStream<infer T>;
} ? T : never;
export interface StreamableHttpOptions {
    /** Only project Web opts in; other clients keep unmodified ACP notifications. */
    preserveLegacyUsageAttribution?: boolean;
    endpoint: string;
    authToken?: string;
    authProvider?: AcpHttpAuthProvider;
    headers?: Record<string, string>;
    reconnect?: {
        enabled?: boolean;
        initialDelay?: number;
        maxDelay?: number;
        maxRetries?: number;
        jitter?: boolean;
    };
    signal?: AbortSignal;
    fetch?: typeof fetch;
    onConnect?: (connectionId: string) => void;
    onDisconnect?: (connectionId: string) => void;
    onError?: (error: Error) => void;
    heartbeatTimeout?: number;
    connectionTimeout?: number;
    postTimeout?: number;
    backpressure?: {
        highWaterMark?: number;
        lowWaterMark?: number;
        pauseTimeout?: number;
    };
    /**
     * Fired before a POST request is sent. The returned callback is invoked
     * when the POST resolves (or rejects), letting the caller time the round-trip
     * and attach status/error info. Return `undefined` to skip end reporting.
     *
     * Kept as a plain callback so this transport stays free of OpenTelemetry deps;
     * consumers (e.g. renderer) can wrap the pair as an OTel span.
     */
    onPostStart?: (message: StreamMessage) => ((result: {
        ok: boolean;
        status?: number;
        error?: Error;
    }) => void) | void;
    /**
     * Fired when the transport begins an SSE GET attempt (first connect and each
     * reconnect). Returned callback fires when connection succeeds or the attempt
     * errors, receiving connectionId or error.
     */
    onSseConnectStart?: (attempt: number, isReconnect: boolean) => ((result: {
        ok: boolean;
        connectionId?: string;
        error?: Error;
    }) => void) | void;
    /**
     * Fired when transport decides to retry connecting after failure or heartbeat
     * timeout. Consumers may use this to record a reconnect event on their current
     * active span.
     */
    onReconnectAttempt?: (attempt: number, delayMs: number, reason: 'error' | 'heartbeat_timeout') => void;
    /**
     * Fired when the inbound queue hits the high-water mark and reader pauses.
     * Useful to spot render-side lag manifesting as sandbox backpressure.
     */
    onBackpressurePause?: (queueSize: number) => void;
    /**
     * Fired when the first chunk of a POST's streaming (text/event-stream) response
     * is read — i.e. first byte / first token arrival. `ttfbMs` is measured from the
     * POST send (onPostStart) to this first chunk. `method` is the ACP method of the
     * POST (e.g. 'session/prompt'), letting consumers gate by request type.
     * Only fires for SSE POST responses (not the GET notification stream, not JSON).
     */
    onFirstChunk?: (method: string, ttfbMs: number) => void;
    /**
     * Provides a fallback W3C traceparent when an outgoing message does not carry
     * its own `params._meta['codebuddy.ai'].traceparent`. Called synchronously per
     * POST so the transport can inject `traceparent`/`X-B3-*` headers and let the
     * remote agent join the caller's current span (e.g. loadSession, session/set_model
     * on the hot path have no per-message trace context on the payload).
     */
    getFallbackTraceparent?: () => string | undefined;
    /** 连接诊断上下文：谁建的这条连接，写进 `acp_transport.*` 诊断日志 */
    diagContext?: AcpTransportDiagContext;
    /**
     * POST /acp/bootstrap payload. When provided, the first SSE connection is
     * established via POST (with this JSON body) instead of GET. The response SSE
     * stream carries initialize/session responses inline. Subsequent reconnections
     * still use GET /acp with the assigned Acp-Connection-Id.
     */
    bootstrapBody?: Record<string, unknown>;
    /**
     * Set of JSON-RPC response ids that belong to the bootstrap sequence. These
     * responses are intercepted from the SSE stream and delivered via
     * `onBootstrapResponse` instead of entering the normal message queue. This
     * prevents the SDK Connection from seeing unmatched responses before it has
     * registered pending handlers.
     */
    bootstrapResponseIds?: Set<number>;
    /**
     * Callback for intercepted bootstrap JSON-RPC responses. Called with each
     * response message whose id is in `bootstrapResponseIds`.
     */
    onBootstrapResponse?: (message: StreamMessage) => void;
    /**
     * Factory for the POST /acp/bootstrap body used to recover a connection after the
     * SSE stream ends naturally (connectionId cleared, see the "Connection ended"
     * branch below). Called fresh on every such reconnect attempt so it always
     * reflects the currently active session — NOT a snapshot of whatever session was
     * active when `bootstrapBody` was first constructed.
     *
     * Opaque to the transport, same as `bootstrapBody` — it has no protocol knowledge
     * (capabilities, session ids) and never builds this body itself. The caller is
     * responsible for always shaping it as `session/load` (never `session/new` — the
     * session already exists by the time a reconnect happens, and replaying
     * `session/new` on it is unverified server-side behavior) against whichever
     * session is currently active on this connection.
     *
     * Responses are NOT intercepted via `bootstrapResponseIds`/`onBootstrapResponse` —
     * they fall through to the normal message queue and are dropped as unmatched
     * (nobody is awaiting these ids). We only need the side effect: the server
     * re-initializes the connection, re-subscribes to its EventLog, and — because
     * `Last-Event-ID` is still sent on this request — can replay events missed while
     * disconnected.
     *
     * Return undefined (or omit this option) to keep the previous behavior — a bare
     * `GET /acp` reconnect with no bootstrap. This keeps the option strictly opt-in
     * so existing callers see zero behavior change.
     */
    getReconnectBootstrap?: () => Record<string, unknown> | undefined;
}
/**
 * Extended Stream interface with connection management
 */
export interface StreamableHttpTransport extends Stream {
    /**
     * Current connection ID, undefined if not connected
     */
    readonly connectionId: string | undefined;
    /**
     * Promise that resolves when the SSE connection is established
     * and the connectionId is available. Callers should await this
     * before sending messages to ensure the transport is ready.
     */
    readonly ready: Promise<void>;
    /**
     * Close the connection gracefully (sends DELETE request)
     */
    close(): Promise<void>;
}
export declare function streamableHttp(options: StreamableHttpOptions): StreamableHttpTransport;
export default streamableHttp;
