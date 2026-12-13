/**
 * Client Implementation Types for Streamable HTTP ACP Client
 *
 * This file contains types specific to the client implementation:
 * - Client state and configuration
 * - Callback types
 * - Event types
 *
 * For protocol extension types, see ../types.ts
 * For SDK re-exports and capabilities, see ../sdk.ts
 */
import type { RequestPermissionRequest, RequestPermissionResponse, SessionNotification } from '@agentclientprotocol/sdk/unstable' with { 'resolution-mode': 'import' };
import type { ClientCapabilities } from '../sdk.js';
import type { AcpHttpAuthProvider } from '../transport/http-auth.js';
import type { AcpTransportDiagContext } from '../transport/transport-diagnostics.js';
import type { Artifact, ArtifactEvent, CheckpointInfo } from '../types.js';
import type { ElicitationFallback, ElicitationResponder } from './elicitation.js';
import type { QuestionAnswers, QuestionRequest } from './questions.js';
/**
 * Client connection states
 */
export type ClientState = 'disconnected' | 'connecting' | 'connected' | 'initialized' | 'error';
/**
 * Callback for session updates
 */
export type SessionUpdateCallback = (update: SessionNotification) => void | Promise<void>;
/**
 * Callback for artifact events
 */
export type ArtifactCallback = (artifact: Artifact, event: ArtifactEvent) => void | Promise<void>;
/**
 * Callback for plan ready events
 */
export type PlanReadyCallback = (artifact: Artifact) => void | Promise<void>;
/**
 * Callback for extension notifications
 */
export type ExtNotificationCallback = (method: string, params: Record<string, unknown>) => void | Promise<void>;
/**
 * Permission request handler
 */
export type PermissionHandler = (params: RequestPermissionRequest) => Promise<RequestPermissionResponse>;
/**
 * Callback for question request events (ask_followup_question)
 */
export type QuestionRequestCallback = (toolCallId: string, request: QuestionRequest) => void | Promise<void>;
/**
 * Reconnection configuration
 */
export interface ReconnectOptions {
    enabled?: boolean;
    initialDelay?: number;
    maxDelay?: number;
    maxRetries?: number;
}
/**
 * Logger interface
 */
export interface Logger {
    debug(message: string, ...args: unknown[]): void;
    info(message: string, ...args: unknown[]): void;
    warn(message: string, ...args: unknown[]): void;
    error(message: string, ...args: unknown[]): void;
}
/**
 * Client configuration options
 */
export interface StreamableHttpClientOptions {
    endpoint: string;
    authToken?: string;
    authProvider?: AcpHttpAuthProvider;
    headers?: Record<string, string>;
    reconnect?: ReconnectOptions;
    initializeTimeout?: number;
    /**
     * Timeout (ms) for waiting on the session/new response (sessionId) via SSE.
     * The POST request returns 202 immediately; the actual response arrives
     * asynchronously through the GET SSE connection. Without a timeout the
     * await would hang indefinitely if the server never responds.
     *
     * Set to 0 to disable the timeout.
     *
     * @default 30000 (30 seconds)
     */
    sessionTimeout?: number;
    /**
     * Timeout (ms) for `session/set_mode` and `session/set_model` requests.
     *
     * These run on the hot sendPrompt path before every prompt. Without a
     * timeout, a briefly unresponsive sandbox makes the client Promise hang
     * forever, silently freezing the UI (issue #60808). On timeout a
     * `TimeoutError` is thrown so the caller can surface an error and keep the
     * pending message card.
     *
     * Set to 0 to disable the timeout.
     *
     * @default 15000 (15 seconds)
     */
    setModeTimeout?: number;
    promptTimeout?: number;
    permissionTimeout?: number;
    heartbeatTimeout?: number;
    postTimeout?: number;
    connectionTimeout?: number;
    onSessionUpdate?: SessionUpdateCallback;
    onArtifact?: ArtifactCallback;
    onPlanReady?: PlanReadyCallback;
    onExtNotification?: ExtNotificationCallback;
    requestPermissionHandler?: PermissionHandler;
    autoApprove?: boolean;
    permissionAutoRejectOnTimeout?: boolean;
    questionTimeout?: number;
    questionAutoCancelOnTimeout?: boolean;
    onQuestionRequest?: QuestionRequestCallback;
    onElicitationRequest?: ElicitationResponder;
    elicitationFallback?: ElicitationFallback;
    logger?: Logger;
    fetch?: typeof fetch;
    clientCapabilities?: ClientCapabilities;
    transportHooks?: {
        /** Opt in for project Web clients receiving legacy turn-result notifications. */
        preserveLegacyUsageAttribution?: boolean;
        onPostStart?: (message: unknown) => ((result: {
            ok: boolean;
            status?: number;
            error?: Error;
        }) => void) | void;
        onSseConnectStart?: (attempt: number, isReconnect: boolean) => ((result: {
            ok: boolean;
            connectionId?: string;
            error?: Error;
        }) => void) | void;
        onReconnectAttempt?: (attempt: number, delayMs: number, reason: 'error' | 'heartbeat_timeout') => void;
        onBackpressurePause?: (queueSize: number) => void;
        /** SSE POST 响应首块到达（首 token TTFB）。ttfbMs = 首块时刻 - POST 发出时刻；method 为 ACP method。 */
        onFirstChunk?: (method: string, ttfbMs: number) => void;
    };
    /**
     * 兜底 traceparent 提供者：当出站 ACP 消息 payload 里没塞 `_meta['codebuddy.ai'].traceparent`
     * 时，transport 会调它拿当前 active span 的 traceparent 注入 header，让 loadSession /
     * setSessionModel 等无法从 UI 层塞 _meta 的调用也参与端到端 trace。
     */
    getFallbackTraceparent?: () => string | undefined;
    /** 连接诊断上下文，透传给 transport，写进 `acp_transport.*` 诊断日志 */
    diagContext?: AcpTransportDiagContext;
}
/**
 * Options for prompt requests
 */
export interface PromptOptions {
    planMode?: boolean;
    _meta?: Record<string, unknown>;
}
/**
 * Events emitted by the client
 */
export interface ClientEvents extends Record<string, unknown> {
    connecting: void;
    connected: void;
    disconnected: void;
    error: Error;
    stateChange: {
        previous: ClientState;
        current: ClientState;
    };
    sessionUpdate: SessionNotification;
    artifactCreated: Artifact;
    artifactUpdated: Artifact;
    artifactDeleted: Artifact;
    permissionRequest: {
        requestId: string;
        params: RequestPermissionRequest;
    };
    permissionResolved: {
        requestId: string;
        optionId: string;
    };
    permissionRejected: {
        requestId: string;
        reason?: string;
    };
    permissionTimeout: {
        requestId: string;
    };
    questionRequest: {
        toolCallId: string;
        request: QuestionRequest;
    };
    questionAnswered: {
        toolCallId: string;
        answers: QuestionAnswers;
    };
    questionCancelled: {
        toolCallId: string;
        reason?: string;
    };
    questionTimeout: {
        toolCallId: string;
    };
    checkpointCreated: CheckpointInfo;
    checkpointUpdated: CheckpointInfo;
}
