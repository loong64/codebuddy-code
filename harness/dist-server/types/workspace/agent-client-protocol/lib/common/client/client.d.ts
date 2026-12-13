/**
 * Streamable HTTP ACP Client
 * Production-grade client for connecting to cloud-hosted ACP agents
 */
import { type ContentBlock, type InitializeResponse, type LoadSessionResponse, type NewSessionResponse, type PromptResponse, type RequestPermissionRequest, type SetSessionModelRequest, type SetSessionModelResponse, type SetSessionModeRequest, type SetSessionModeResponse } from '../sdk.js';
import { type QuestionAnswers, type QuestionRequest } from './questions.js';
import type { ClientEvents, ClientState, PromptOptions, StreamableHttpClientOptions } from './types.js';
/**
 * Production-grade Streamable HTTP ACP Client
 *
 * Features:
 * - Full ACP protocol support (initialize, session, prompt, cancel)
 * - Artifact notification handling
 * - Permission handling with timeout support
 * - Extension method support
 * - Type-safe event system
 * - Configurable logging
 */
export declare class StreamableHttpClient {
    private connection;
    private transport?;
    private options;
    private state;
    private initializeResponse?;
    /**
     * Whichever ACP session is currently active on this connection. Updated on every
     * successful connectWithBootstrap/connectWithBootstrapNew/createSession/loadSession
     * — a single connection may create multiple sessions over its lifetime (see
     * CloudAgentConnection), so this must always reflect the latest one, not just the
     * one this client happened to start with. Read fresh (never a stale snapshot) by
     * the transport's `getReconnectBootstrap` on every natural-end reconnect attempt —
     * see streamable-http.ts for why a snapshot taken at connect time would be wrong.
     *
     * `historyRound` is the `_meta['codebuddy.ai'].round` of the load that established
     * the session. The reconnect `session/load` must carry it too, otherwise the server
     * takes the legacy full-load path and replays the whole history from offset 0.
     */
    private currentSession?;
    private artifactManager;
    private permissionManager;
    private questionManager;
    private extensionManager;
    private emitter;
    constructor(options: StreamableHttpClientOptions);
    /**
     * Get current client state
     */
    get currentState(): ClientState;
    /**
     * Check if client is initialized
     */
    get isInitialized(): boolean;
    /**
     * Check if client is connected (but maybe not initialized)
     */
    get isConnected(): boolean;
    /**
     * SDK 已关闭底层 ACP 连接时返回关闭原因，否则返回 undefined。
     *
     * 任一请求的 POST 失败（如网关 502）都会让 SDK 关闭整条连接，此后所有请求都直接以
     * 该原因拒绝、不再发出网络请求；而 client 自身的 state 仍停在 initialized。
     * 调用方需据此重建连接，不能继续复用。
     */
    get connectionClosedReason(): unknown;
    /**
     * Get agent capabilities from initialization response
     */
    get agentCapabilities(): import("../sdk.js").SdkAgentCapabilities | undefined;
    /**
     * Get full initialization response
     */
    get initializeResult(): InitializeResponse | undefined;
    /**
     * Get current transport connection ID
     */
    get connectionId(): string | undefined;
    /**
     * Builds the transport's `getReconnectBootstrap` body: always `session/load`
     * against `this.currentSession` (never `session/new` — a reconnect only happens
     * after a session already exists), read fresh on every call so a session switch
     * mid-connection (createSession/loadSession called again after the initial
     * bootstrap) is picked up. Returns undefined before any session has been
     * established, in which case the transport falls back to its pre-existing bare
     * `GET /acp` reconnect behavior.
     *
     * Responses to this request are intentionally not routed through
     * `bootstrapResponseIds`/`onBootstrapResponse` — see streamable-http.ts. The ids
     * below only need to avoid colliding with whatever the SDK's own id generator is
     * using *at this moment*; they intentionally reuse the same low integers as the
     * very first bootstrap (which never collides, being the first request ever sent)
     * BUT this call may happen hours into a session, so 900001/900002 are used
     * instead to stay clearly outside the SDK's normal counting range.
     *
     * Capabilities are built via `buildClientCapabilities()` — the same helper used by
     * the first-connect paths — so this `initialize` re-declares `elicitation.form`
     * exactly like the original one did. The server re-initializes the connection on
     * this request (see streamable-http.ts), so omitting it here would silently drop
     * elicitation support for the rest of the connection's lifetime after any
     * natural-end reconnect.
     */
    private buildReconnectBootstrapBody;
    private setState;
    /**
     * Connect and initialize the client
     */
    connect(): Promise<InitializeResponse>;
    /**
     * Connect, initialize, and load session in a single POST /acp/bootstrap request.
     * Reduces 3 round-trips (GET SSE + POST initialize + POST session/load) to 1.
     * Requires the sandbox to support the bootstrap endpoint.
     */
    connectWithBootstrap(params: {
        sessionId: string;
        cwd: string;
        /**
         * Session-level config options（如 language）随 bootstrap 一起下发。对齐小程序
         * buildCloudBootstrapPlan：只发不拦截响应（fire-and-forget），交由 SDK Connection
         * 正常处理，避免占用 bootstrap barrier。
         */
        configOptions?: {
            configId: string;
            value: string;
        }[];
        /** 首发模型（session/set_model）随 load bootstrap 一起下发。缺省则不合并。 */
        setModel?: {
            modelId: string;
        };
        /** 首发会话模式（session/set_mode）随 load bootstrap 一起下发。缺省则不合并。 */
        setMode?: {
            modeId: string;
        };
        /**
         * session/load 的 `_meta`（如 `codebuddy.ai.round` 历史分页轮数）。
         * 有值时随 bootstrap 的 sessionLoad.params 下发，缺省不发该字段。
         */
        loadMeta?: Record<string, unknown>;
    }): Promise<{
        initializeResponse: InitializeResponse;
        loadSessionResponse: LoadSessionResponse;
    }>;
    /**
     * Bootstrap for new session creation: connect, initialize, session/new in a single
     * POST /acp/bootstrap request, with optional set_config_option(language) + set_model
     * + set_mode 合并。把新建对话的建连初始化动作
     * （initialize + session/new + set_config_option + set_model + set_mode）压进一个 POST。
     *
     * 首发 prompt **不合并**：服务端对 Teams 模式的 bootstrap 明确拒绝带 prompt
     * （acp_router.go 返回 400 "bootstrap prompt does not support Teams mode yet"），
     * 故 prompt 走建连后的独立 session/prompt 单发。网络面板：bootstrap(5合1) + prompt(1) = 2 个。
     *
     * barrier 等 initialize + session/new(+ set_model + set_mode)；set_config_option 不进 barrier
     * （fire-and-forget）。
     */
    connectWithBootstrapNew(params: {
        sessionId: string;
        cwd: string;
        mcpServers?: unknown[];
        setModel?: {
            modelId: string;
        };
        /** 首发会话模式（session/set_mode）。进 barrier；失败阻断（#60808）。 */
        setMode?: {
            modeId: string;
        };
        /**
         * Session-level config options（如 language）随 bootstrap 一起下发（fire-and-forget,
         * 不进 barrier）。对齐小程序 buildCloudBootstrapPlan。
         */
        configOptions?: {
            configId: string;
            value: string;
        }[];
    }): Promise<{
        initializeResponse: InitializeResponse;
        sessionNewResponse: unknown;
        modelError?: string;
        modeError?: string;
    }>;
    /**
     * Disconnect the client gracefully
     * Sends DELETE request to server before closing local resources
     */
    disconnect(): Promise<void>;
    /**
     * Create the client handler for the connection
     */
    private createClientHandler;
    /** 云端连接的 client capabilities：调用方声明 → 云端默认（fs 全 false）→ elicitation。 */
    private buildClientCapabilities;
    /**
     * Create a new session
     *
     * Retries on transient network errors (e.g., proxy connection reset)
     * since session/new is idempotent and safe to retry.
     *
     * A timeout (`options.sessionTimeout`, default 30 s) guards against the
     * SSE response never arriving — the POST returns 202 immediately and the
     * sessionId comes back via GET SSE, which can hang indefinitely.
     * On timeout a `SessionError` is thrown.
     */
    createSession(cwd: string): Promise<NewSessionResponse>;
    /**
     * Load an existing session
     * Requires agent to support loadSession capability
     *
     * @param _meta 可选 JSON-RPC `_meta`（如 `codebuddy.ai.round` 历史分页轮数），
     *              有值时随 session/load 请求下发，缺省不发该字段。
     */
    loadSession(sessionId: string, cwd: string, _meta?: Record<string, unknown>): Promise<LoadSessionResponse>;
    /**
     * Set the session mode
     *
     * Guarded by a timeout (`options.setModeTimeout`, default 15 s). This call
     * runs on the hot sendPrompt path before every prompt; without a timeout a
     * briefly unresponsive sandbox would make this Promise hang forever and
     * silently freeze the UI (issue #60808). On timeout a `TimeoutError` is
     * thrown so the caller can surface an error and keep the pending message.
     */
    setSessionMode(params: SetSessionModeRequest): Promise<SetSessionModeResponse>;
    /**
     * Set the session model
     * @experimental This API is unstable and may change
     *
     * SDK 0.25 移除了 typed 的 unstable_setSessionModel；session/set_model 是
     * 本仓库保留的扩展方言，经 extMethod 原样发送（agent 侧在 extMethod 回退
     * 分发里处理）。
     *
     * Guarded by the same `setModeTimeout` as `setSessionMode` (issue #60808).
     */
    setSessionModel(params: SetSessionModelRequest): Promise<SetSessionModelResponse>;
    /**
     * Send a prompt to the agent
     */
    prompt(sessionId: string, prompt: ContentBlock[], options?: PromptOptions): Promise<PromptResponse>;
    /**
     * Cancel ongoing operations for a session
     */
    cancel(sessionId: string): Promise<void>;
    /**
     * Resolve a pending permission request
     */
    resolvePermission(requestId: string, optionId: string): boolean;
    /**
     * Reject a pending permission request
     */
    rejectPermission(requestId: string, reason?: string): boolean;
    /**
     * Get all pending permissions
     */
    getPendingPermissions(): Map<string, {
        params: RequestPermissionRequest;
        createdAt: number;
    }>;
    /**
     * Check if there are pending permissions
     */
    hasPendingPermissions(): boolean;
    /**
     * Answer a pending question request with user's selections
     */
    answerQuestion(toolCallId: string, answers: QuestionAnswers): boolean;
    /**
     * Cancel a pending question request
     */
    cancelQuestion(toolCallId: string, reason?: string): boolean;
    /**
     * Get all pending question requests
     */
    getPendingQuestions(): Map<string, {
        request: QuestionRequest;
        createdAt: number;
    }>;
    /**
     * Check if there are pending question requests
     */
    hasPendingQuestions(): boolean;
    /**
     * Send an extension method request
     */
    extMethod(method: string, params: Record<string, unknown>): Promise<Record<string, unknown>>;
    /**
     * Send an extension notification
     */
    extNotification(method: string, params: Record<string, unknown>): Promise<void>;
    on<K extends keyof ClientEvents>(event: K, listener: (data: ClientEvents[K]) => void | Promise<void>): this;
    off<K extends keyof ClientEvents>(event: K, listener: (data: ClientEvents[K]) => void | Promise<void>): this;
    once<K extends keyof ClientEvents>(event: K, listener: (data: ClientEvents[K]) => void | Promise<void>): this;
    emit<K extends keyof ClientEvents>(event: K, data: ClientEvents[K]): boolean;
    removeAllListeners<K extends keyof ClientEvents>(event?: K): this;
    private handleSessionUpdate;
    private handleRequestPermission;
    private handleExtNotification;
    private handleExtMethod;
    private ensureInitialized;
    /**
     * Race a request Promise against the `setModeTimeout` guard.
     *
     * Used for `session/set_mode` / `session/set_model`, which sit on the hot
     * sendPrompt path. A timeout of <= 0 disables the guard. On timeout a
     * `TimeoutError` is thrown (issue #60808).
     */
    private withRequestTimeout;
}
export default StreamableHttpClient;
