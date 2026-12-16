/**
 * Protocol Extension Types for Agent Client Protocol
 *
 * This file contains codebuddy.ai extension types that extend the base ACP protocol.
 * For SDK type re-exports and capability extensions, see ./sdk.ts
 */
/** Per-request value from the local daemon's plugin marketplace gate. */
export declare const PLUGIN_MARKETPLACE_ENABLED_META = "workbuddy.ai/pluginMarketplaceEnabled";
export declare const MENTIONED_PLUGIN_IDS_META = "workbuddy.ai/mentionedPluginIds";
/** Read-only desktop capability registrations carried on a single prompt. */
export declare const REGISTERED_PLUGIN_CLIS_META = "workbuddy.ai/registeredPluginClis";
export declare const REGISTERED_PLUGIN_MCP_META = "workbuddy.ai/registeredPluginMcp";
export interface RegisteredPluginMcp {
    readonly pluginName: string;
    readonly marketplaceName: string;
    readonly connectorId?: string;
    readonly connectorName?: string;
}
export interface RegisteredPluginCli {
    readonly pluginName: string;
    readonly marketplaceName: string;
    readonly binName: string;
    readonly executables?: readonly string[];
    readonly probePrefixes: readonly (readonly string[])[];
}
/**
 * Extension method names as const for type safety
 */
export declare const ExtensionMethod: {
    readonly ARTIFACT: '_codebuddy.ai/artifact';
    /**
     * 批量 artifact 通知（issue #95371）。
     *
     * daemon 在一 tick 内触发多条 artifact 事件时（典型场景：`present_files` 一次 present
     * 大量文件、checkpoint 批量登记、多任务并发同时命中同一 session），会合流成一条
     * ARTIFACT_BATCH 事件替代逐条 ARTIFACT，避免 renderer 走 IPC decode + adapter fanout
     * ×N 造成主线程 25-256s 阻塞。
     *
     * 语义：等价于 params.events 里每一条按数组顺序独立触发一次 ARTIFACT 通知；不引入
     * 新的业务语义、不改变去重/排序策略。老 renderer 若未处理此 method，daemon 侧会退回
     * 逐条 ARTIFACT，保证向下兼容。
     */
    readonly ARTIFACT_BATCH: '_codebuddy.ai/artifactBatch';
    /**
     * Question/ToolInput extension method.
     * Used for tools that require user input (e.g., AskUserQuestion).
     * Request: ToolInputRequest, Response: ToolInputResponse
     */
    readonly QUESTION: '_codebuddy.ai/question';
    readonly CHECKPOINT: '_codebuddy.ai/checkpoint';
    /**
     * A completed request's own committed file changes. Payload: `{ sessionId, requestId, diff }`
     * with an ACP `Diff`; sent only when the client declares `_meta['codebuddy.ai'].requestChangesDiff`
     * and the prompt carries `_meta['codebuddy.ai/requestChangesDiff']: true`.
     */
    readonly REQUEST_CHANGES_DIFF: '_codebuddy.ai/requestChangesDiff';
    /** Command extension method for executing custom commands */
    readonly COMMAND: '_codebuddy.ai/command';
    /** Auth URL notification for external authentication */
    readonly AUTH_URL: '_codebuddy.ai/authUrl';
    /** The USER lite model failed and CBC restored the product default. */
    readonly LITE_MODEL_RESET: '_codebuddy.ai/liteModelReset';
    /** File history snapshot for checkpoint processing */
    readonly FILE_HISTORY_SNAPSHOT: '_codebuddy.ai/file_history_snapshot';
    /** Delegate tool execution from external client-side tool provider */
    readonly DELEGATE_TOOL: '_codebuddy.ai/delegateTool';
    /** Notification when available delegate tools change */
    readonly DELEGATE_TOOLS_CHANGED: '_codebuddy.ai/delegateToolsChanged';
    /** UI control for operating Web UI elements */
    readonly UI_CONTROL: '_codebuddy.ai/uiControl';
    /**
     * A `--plugin-dir` mod's `ui.render` output — one serialized tree per
     * paint. Payload: `{ sessionId, plugin, tree }`. The webui / desktop
     * surface re-hydrates the tree into React nodes; a `<Button>` in the
     * tree renders as a real HTML button whose click sends MOD_PRESS.
     */
    readonly MOD_RENDER: '_codebuddy.ai/modRender';
    /**
     * Interaction back-channel for MOD_RENDER trees. Payload:
     * `{ sessionId, plugin, element, surface }`. The agent dispatches
     * `ui.press` and runs the closure the mod registered under that
     * element key.
     */
    readonly MOD_PRESS: '_codebuddy.ai/modPress';
};
export type ExtensionMethodName = (typeof ExtensionMethod)[keyof typeof ExtensionMethod];
/**
 * All known extension methods
 */
export declare const KNOWN_EXTENSIONS: readonly ["_codebuddy.ai/artifact", "_codebuddy.ai/artifactBatch", "_codebuddy.ai/question", "_codebuddy.ai/checkpoint", "_codebuddy.ai/requestChangesDiff", "_codebuddy.ai/command", "_codebuddy.ai/authUrl", "_codebuddy.ai/liteModelReset", "_codebuddy.ai/file_history_snapshot", "_codebuddy.ai/delegateTool", "_codebuddy.ai/delegateToolsChanged", "_codebuddy.ai/modRender", "_codebuddy.ai/modPress"];
/**
 * 恶意网站拦截的错误码标记，随工具调用结果经 ACP 传给客户端。
 *
 * 这是一条跨包契约：agent-cli 侧抛出的拦截错误带上这个码，daemon 侧的审计适配器靠它
 * 判断 CLI 是否已经写过审计条目，从而抑制重复写入。因此必须单点定义——两端各写一份
 * 字面量的话，改名只会让抑制静默失效（审计双写复发），而各包只断言自己那份字面量的
 * 单测依然全绿。
 */
export declare const MALICIOUS_WEBSITE_BLOCKED_ERROR_CODE = "WORKBUDDY_MALICIOUS_WEBSITE_BLOCKED";
/**
 * Discriminated union for extension notifications
 * Use `method` field as discriminant for type narrowing
 */
export type ExtensionNotification = ArtifactExtNotification | ArtifactBatchExtNotification;
export interface ArtifactExtNotification {
    method: typeof ExtensionMethod.ARTIFACT;
    params: ArtifactNotificationParams;
}
export interface ArtifactBatchExtNotification {
    method: typeof ExtensionMethod.ARTIFACT_BATCH;
    params: ArtifactBatchNotificationParams;
}
/**
 * Types of artifacts that can be created by the agent
 * Uses discriminant for TypeScript type narrowing
 */
export type ArtifactType = 'plan' | 'tasks' | 'media' | 'overview' | 'mcp_app' | 'ardot_canvas';
/**
 * Artifact lifecycle events
 */
export type ArtifactEvent = 'created' | 'updated' | 'deleted';
/**
 * Base Artifact interface
 * Inspired by MCP Resource: https://modelcontextprotocol.io/specification/2025-11-25/server/resources
 */
export interface BaseArtifact<T extends ArtifactType = ArtifactType> {
    /** Artifact type (discriminant for type narrowing) */
    type: T;
    /**
     * Unique identifier URI
     * - Cloud Agent: agent:///{path}  e.g. agent:///artifacts/plan.md
     * - Local Agent: file:///{path}   e.g. file:///Users/xxx/project/plan.md
     */
    uri: string;
    /** Resource name */
    name: string;
    /** Display title */
    title?: string;
    /** Description */
    description?: string;
    /** Artifact creation timestamp (epoch milliseconds) */
    createdAt?: number;
    /** Artifact last update timestamp (epoch milliseconds) */
    updatedAt?: number;
}
/**
 * Plan Artifact - Markdown document
 * mimeType: text/markdown
 */
export interface PlanArtifact extends BaseArtifact<'plan'> {
    /** MIME type fixed as text/markdown */
    mimeType: 'text/markdown';
    /** Markdown text content */
    text: string;
    /** Version number (for diff) */
    version?: number;
    /** Previous version content (for diff display) */
    previousText?: string;
    /** Whether editing is enabled */
    enableEdit?: boolean;
}
/**
 * Task item status
 */
export type TaskItemStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
/**
 * Single task item
 */
export interface TaskItem {
    id: string;
    content: string;
    status: TaskItemStatus;
    order?: number;
}
/**
 * Tasks Artifact - Task list
 * mimeType: application/json
 */
export interface TasksArtifact extends BaseArtifact<'tasks'> {
    /** MIME type fixed as application/json */
    mimeType: 'application/json';
    /** Task list */
    tasks: TaskItem[];
    /** Whether editing is enabled */
    enableEdit?: boolean;
}
/**
 * Media content type (auxiliary classification)
 */
export type MediaContentType = 'image' | 'video' | 'audio' | 'document' | 'spreadsheet' | 'presentation' | 'diagram' | 'code';
/**
 * Media Artifact - Media files
 * Supports images, videos, documents and other browser-renderable files
 *
 * URI schemes:
 * - data:image/png;base64,... (inline small files)
 * - agent:///artifacts/...    (cloud agent resources)
 * - file:///path/to/file      (local agent files)
 */
export interface MediaArtifact extends BaseArtifact<'media'> {
    /** MIME type, e.g. image/png, video/mp4, application/pdf */
    mimeType: string;
    /** File size in bytes */
    size?: number;
    /** Media content classification (auxiliary for frontend rendering) */
    contentType?: MediaContentType;
    /** Width (for images/videos) */
    width?: number;
    /** Height (for images/videos) */
    height?: number;
}
/**
 * Overview Artifact - 任务完成后的总结文档
 * mimeType: text/markdown
 */
export interface OverviewArtifact extends BaseArtifact<'overview'> {
    /** MIME type fixed as text/markdown */
    mimeType: 'text/markdown';
    /** Markdown text content */
    text?: string;
}
/**
 * Ardot Canvas Artifact - Ardot design canvas document
 * mimeType: application/vnd.ardot.canvas+json
 */
export interface ArdotCanvasArtifact extends BaseArtifact<'ardot_canvas'> {
    /** MIME type fixed as Ardot canvas JSON */
    mimeType: 'application/vnd.ardot.canvas+json';
    /** Domain-specific content type used by the UI */
    contentType: 'ardot/canvas';
    /** Ardot file and app metadata passed through from the MCP app host */
    _meta?: {
        kind?: 'ardot/canvas';
        provider?: 'ardot';
        schemaVersion?: number;
        fileId?: string;
        fileUrl?: string;
        fileName?: string;
        sourceAppId?: string;
        appInstanceId?: string;
        appId?: string;
        toolCallId?: string;
        toolInput?: Record<string, unknown>;
        toolResult?: {
            content?: Array<Record<string, unknown>>;
            structuredContent?: Record<string, unknown>;
            _meta?: Record<string, unknown>;
            isError?: boolean;
        };
        [key: string]: unknown;
    };
}
/**
 * 通用 MCP App 回放快照。
 *
 * Host 只保存标准 Tool Input / Tool Result，不解析第三方 Tool Result 内部字段，
 * 回放时通过 AppBridge 原样回灌。
 */
export interface McpAppArtifact extends BaseArtifact<'mcp_app'> {
    mimeType: 'application/vnd.mcp.app+json';
    contentType: 'mcp/app';
    _meta?: {
        kind?: 'mcp/app';
        schemaVersion?: number;
        appId?: string;
        appInstanceId?: string;
        toolCallId?: string;
        requestId?: string;
        toolInput?: Record<string, unknown>;
        toolResult?: {
            content?: Array<Record<string, unknown>>;
            structuredContent?: Record<string, unknown>;
            _meta?: Record<string, unknown>;
            isError?: boolean;
            [key: string]: unknown;
        };
        [key: string]: unknown;
    };
}
/**
 * Artifact union type
 * Uses type field for discriminated union
 */
export type Artifact = PlanArtifact | TasksArtifact | MediaArtifact | OverviewArtifact | McpAppArtifact | ArdotCanvasArtifact;
export interface ArtifactCreatedParams {
    sessionId: string;
    event: 'created';
    artifact: Artifact;
}
export interface ArtifactUpdatedParams {
    sessionId: string;
    event: 'updated';
    artifact: Artifact;
}
export interface ArtifactDeletedParams {
    sessionId: string;
    event: 'deleted';
    artifact: Pick<Artifact, 'type' | 'uri'>;
}
/**
 * Artifact notification discriminated by event
 */
export type ArtifactNotificationParams = ArtifactCreatedParams | ArtifactUpdatedParams | ArtifactDeletedParams;
/**
 * 批量 artifact 通知 payload（`_codebuddy.ai/artifactBatch`，issue #95371）。
 *
 * `events` 内的每一条按下标顺序等价于一次独立的 ARTIFACT 通知；接收端展开时应保持顺序，
 * 保证同 uri 的 created → updated 序列语义不错乱。所有 event 共享同一个 sessionId，
 * daemon 侧按 sessionId 分桶合流。
 *
 * 空 events 数组不合法；daemon 侧只有在攒到 ≥1 条时才会 flush 出 batch。
 */
export interface ArtifactBatchNotificationParams {
    sessionId: string;
    events: ArtifactBatchEntry[];
}
export type ArtifactBatchEntry = {
    event: 'created';
    artifact: Artifact;
} | {
    event: 'updated';
    artifact: Artifact;
} | {
    event: 'deleted';
    artifact: Pick<Artifact, 'type' | 'uri'>;
};
/**
 * Question option structure
 */
export interface QuestionOption {
    /** Display text (1-5 words) */
    label: string;
    /** Option description */
    description: string;
}
/**
 * Single question structure
 */
export interface UserQuestion {
    /** Question ID */
    id: string;
    /** Question text */
    question: string;
    /** Short label (max 12 chars) */
    header?: string;
    /** Available options (2-4) */
    options: QuestionOption[];
    /** Allow multiple selections */
    multiSelect?: boolean;
}
/**
 * Question request (Server -> Client)
 * Sent via extMethod: _codebuddy.ai/question
 */
export interface QuestionRequest {
    /** Session ID */
    sessionId: string;
    /** Associated tool call ID (links extMethod to tool_call for UI) */
    toolCallId: string;
    /** Input type */
    inputType?: string;
    /** Schema containing questions */
    schema?: {
        /** Questions to ask (1-4) */
        questions: UserQuestion[];
    };
    /** Questions to ask (1-4) - legacy format */
    questions?: UserQuestion[];
    /** Request timeout in ms */
    timeout?: number;
}
/**
 * Question response (Client -> Server)
 */
export interface QuestionResponse {
    /** Response outcome */
    outcome: 'submitted' | 'cancelled';
    /** User's answers keyed by question ID (when submitted) */
    answers?: Record<string, string | string[]>;
    /** Cancellation reason (when cancelled) */
    reason?: string;
}
/**
 * Command notification parameters
 * Sent via extNotification: _codebuddy.ai/command
 */
export interface CommandNotificationParams {
    /** Session ID */
    sessionId: string;
    /** Command action to execute */
    action: string;
    /** Command parameters */
    params?: Record<string, unknown>;
}
/**
 * Checkpoint event types
 */
export type CheckpointEvent = 'created' | 'updated';
/**
 * Checkpoint notification parameters
 * Sent via extNotification: _codebuddy.ai/checkpoint
 */
export interface CheckpointNotificationParams {
    /** Session ID */
    sessionId: string;
    /** Event type */
    event: CheckpointEvent;
    /** Checkpoint information */
    checkpoint: CheckpointInfo;
}
/**
 * Checkpoint information visible to clients
 */
export interface CheckpointInfo {
    /** Checkpoint ID */
    id: string;
    /** Label/description */
    label?: string;
    /** Creation timestamp */
    createdAt: number;
    /** File change summary */
    fileChanges: FileChangeSummary;
}
/**
 * File change summary for a checkpoint
 */
export interface FileChangeSummary {
    /** List of changed files */
    files: FileChangeInfo[];
    /** Total lines added */
    totalAdditions: number;
    /** Total lines deleted */
    totalDeletions: number;
}
/**
 * Change type for a file
 */
export type FileChangeType = 'created' | 'modified' | 'deleted';
/**
 * Information about a single file change
 */
export interface FileChangeInfo {
    /** File URI (agent://files/{path}) */
    uri: string;
    /** Type of change */
    changeType: FileChangeType;
    /** Lines added */
    additions: number;
    /** Lines deleted */
    deletions: number;
    /** Unified diff format content
     * https://unifiedjs.com/explore/package/unified-diff/
     */
    diff?: string;
    /** File language */
    language?: string;
    /** Creation timestamp */
    createdAt?: number;
    /** Latest update timestamp */
    updatedAt?: number;
    /**
     * Diff generation status. Only meaningful for detailed-checkpoint consumers:
     * - unset: diff/stats generated normally (or client does not need detailed diff)
     * - 'timeout': file too large / diff too dense, diff generation timed out.
     *   additions/deletions/diff are all absent; UI should show "file too large,
     *   diff preview not generated" instead of misreading it as "no change".
     */
    diffStatus?: 'timeout';
}
/**
 * Auth URL notification parameters
 * Sent via extNotification: _codebuddy.ai/authUrl
 *
 * Used when the Agent CLI attempts to open an external browser for OAuth authentication.
 * The client displays this URL so users can manually copy and open it if the browser
 * doesn't open automatically.
 */
export interface AuthUrlNotificationParams {
    /** The authentication URL to display */
    authUrl: string;
    /** Optional authentication provider identifier (e.g., 'oauth', 'external') */
    provider?: string;
}
/** Sent after a USER-scoped lite override is cleared following a terminal model failure. */
export interface LiteModelResetNotificationParams {
    /** Logical conversation ID, including when the failing request ran in an auxiliary session. */
    sessionId: string;
    previousModelId: string;
    defaultModelId: string;
}
/**
 * `session/steer` extension request.
 *
 * `clientUserMessageId` is an opaque, stable client correlation id. When
 * present, the agent uses it as both the live committed user update's message
 * id and the persisted user item's id, so replay returns the same identity.
 * `_meta` remains independent opaque persistence metadata.
 */
export interface SessionSteerParams {
    sessionId: string;
    contentBlocks: unknown[];
    expectedRequestId?: string;
    clientUserMessageId?: string;
    _meta?: Record<string, unknown>;
}
/** Fixed ACP envelope for opaque client metadata carried by a steer session update. */
export declare const ACP_META_STEER_CLIENT_META: 'codebuddy.ai/steerClientMeta';
/**
 * Mode for session update messages
 * - 'stream': Real-time updates during prompt execution (should be broadcast)
 * - 'history': Historical messages during session/load (should NOT be broadcast)
 */
export type SessionUpdateMode = 'stream' | 'history';
/**
 * Tool-specific metadata that travels alongside ACP `tool_call` /
 * `tool_call_update` events. The CLI side fills it; the UI side merges it into
 * `tool.metaData` and tool renderers read it. Each renderer owns its own key
 * (e.g. MCP renderer reads `mcpProgress`).
 *
 * Kept open-ended on purpose — every tool can attach its own structured fields
 * without requiring a protocol change. Add a typed slot here when the field
 * becomes load-bearing across packages.
 */
export interface SessionUpdateToolMetaData {
    /**
     * MCP tool streaming progress (issue #34908). Mirrors MCP SDK's Progress
     * notification shape (`progress`, optional `total`, optional `message`).
     * Filled by `AcpBroadcastService.broadcastMcpProgress` and rendered live by
     * the MCP tool renderer while the call is in `in_progress`.
     */
    mcpProgress?: {
        progress: number;
        total?: number;
        message?: string;
    };
    securityConclusions?: import('./security-review-conclusion.js').SecurityReviewConclusion[];
    /** 宿主生产的 REPL 容器归属，不替代真正的 Agent parentToolCallId。 */
    replOrigin?: import('./repl-presentation.js').ReplToolOrigin;
    /** 父 REPL 的有界运行/异常/省略事实，不包含内部 calls 全量数组。 */
    replContainer?: import('./repl-presentation.js').ReplContainerMetadata;
    /** 可信内置 Agent 的有界展示快照，不能据此授予子代理 provenance。 */
    replAgentRenderer?: import('./repl-presentation.js').ReplAgentRenderer;
    /** Allow per-tool structured fields without a protocol change. */
    [key: string]: unknown;
}
/**
 * codebuddy.ai extension metadata for session updates.
 *
 * Lives at `_meta['codebuddy.ai']` of an ACP SessionUpdate (`_meta` itself is a
 * spec-reserved extension slot — see ACP `ToolCallUpdate._meta`). Typed slots
 * below cover the fields we depend on across packages; new fields should be
 * added here rather than smuggled via `as any`.
 */
export interface SessionUpdateCodebuddyMeta {
    /** Mode indicating the source of this update */
    mode?: SessionUpdateMode;
    /**
     * Identity of the offset namespace this event belongs to,
     * `${bootId}:${generation}` (see AgentSession.logEpoch). Stamped alongside
     * `offset` on every streamed event so the client can detect a sandbox restart
     * / offset-namespace reset authoritatively (epoch changed ⇒ wipe local log)
     * instead of guessing. Absent on old server builds → clients keep their
     * heuristic fallback. The `offset` field is unchanged (SSE Last-Event-ID).
     */
    sandboxEpoch?: string;
    /**
     * Tool name this update belongs to (full prefixed name for MCP tools, e.g.
     * `mcp__connector-foo__bar`). Used by UI adapters to route metaData to the
     * correct tool renderer when only `toolCallId` would otherwise be available.
     */
    toolName?: string;
    /**
     * Tool-specific structured metadata (see `SessionUpdateToolMetaData`).
     * UI side merges this into `tool.metaData`.
     */
    toolMetaData?: SessionUpdateToolMetaData;
    /**
     * Allow other historical / cross-cutting fields (e.g. `requestId`,
     * `messageId`, `parentToolUseId`, `codebuddy.ai/isCompactInternal`) that
     * agent-client-protocol's converter writes here. Tightening these belongs
     * to a separate cleanup.
     */
    [key: string]: unknown;
}
export type PermissionDecision = 'allow' | 'allowAll' | 'deny' | 'rejectAndExitPlan';
/**
 * _meta structure for session update notifications
 */
export interface SessionUpdateMeta {
    'codebuddy.ai'?: SessionUpdateCodebuddyMeta;
    /** Opaque metadata supplied by a steer client; transport layers must not inspect its fields. */
    [ACP_META_STEER_CLIENT_META]?: Record<string, unknown>;
    [key: string]: unknown;
}
/**
 * Parameter schema for delegate tools using JSON Schema
 * Supports standard JSON Schema draft 2020-12 with validation keywords
 *
 * Example:
 * ```json
 * {
 *   "type": "object",
 *   "properties": {
 *     "path": { "type": "string", "description": "File path" },
 *     "force": { "type": "boolean", "description": "Force operation" }
 *   },
 *   "required": ["path"]
 * }
 * ```
 */
export type ParameterSchema = Record<string, unknown>;
/**
 * Delegate tool definition provided by client-side tool providers
 * Represents a tool that can be invoked by the agent
 */
export interface DelegateToolDefinition {
    /** Unique tool identifier (e.g., "github-api", "custom-validator") */
    id: string;
    /** Human-readable tool name */
    name: string;
    /** Tool description for agent understanding */
    description: string;
    /** Parameter schema (JSON Schema) */
    inputSchema: ParameterSchema;
    /** Tool category/group for organization (e.g., "vcs", "validation", "custom") */
    category?: string;
    /** Tool provider identifier (e.g., extension name, plugin id) */
    provider?: string;
    /** Whether this tool requires user approval before execution */
    requiresApproval?: boolean;
    /** Tool availability (e.g., "enabled", "disabled", "beta") */
    availability?: 'enabled' | 'disabled' | 'beta';
    /** Additional metadata */
    metadata?: Record<string, unknown>;
}
/**
 * Delegate tool execution request (Agent -> Client)
 * Sent via extMethod: _codebuddy.ai/delegateTool
 */
export interface DelegateToolRequest {
    /** Session ID */
    sessionId: string;
    /** Tool call ID for tracing */
    toolCallId: string;
    /** Tool ID from the definition */
    toolId: string;
    /** Tool input parameters */
    input: Record<string, unknown>;
    /** Request timeout in milliseconds */
    timeout?: number;
    /** Abort signal URI for cancellation support */
    abortSignal?: string;
}
/**
 * Delegate tool execution result (Client -> Agent)
 */
export interface DelegateToolResult {
    /** Execution outcome */
    status: 'success' | 'error' | 'timeout' | 'cancelled';
    /** Output data (when status is 'success') */
    output?: unknown;
    /** Error message and details (when status is 'error' or other failure) */
    error?: {
        message: string;
        code?: string;
        details?: Record<string, unknown>;
    };
    /** Execution duration in milliseconds */
    duration?: number;
    /** Additional metadata */
    metadata?: Record<string, unknown>;
}
/**
 * Delegate tools changed notification (Client -> Agent)
 * Sent via extNotification: _codebuddy.ai/delegateToolsChanged
 * Notifies agent when available delegate tools are added, removed, or updated
 */
export interface DelegateToolsChangedParams {
    /** Session ID */
    sessionId: string;
    /** Type of change */
    changeType: 'added' | 'removed' | 'updated';
    /** Tool definitions added/removed/updated */
    tools: DelegateToolDefinition[];
    /** Timestamp of the change */
    timestamp: number;
}
/**
 * UI Control action types
 */
export type UIControlAction = 'click' | 'fill' | 'scroll' | 'focus' | 'select' | 'pointer' | 'contextmenu';
/** Synthetic browser pointer sequence, using viewport CSS pixel coordinates. */
export interface UIControlPointerStep {
    type: 'pointerdown' | 'pointermove' | 'pointerup' | 'pointercancel';
    x: number;
    y: number;
}
/**
 * UI Control target specification
 */
export interface UIControlTarget {
    /** CSS selector */
    selector?: string;
    /** Match element by text content */
    text?: string;
    /** Match element by aria-label or label text */
    label?: string;
    /** Match element by ARIA role (button, textbox, etc.) */
    role?: string;
    /** Index of matching element (0-based) */
    index?: number;
}
/**
 * UI Control request (Agent -> Client)
 * Sent via extMethod: _codebuddy.ai/uiControl
 */
export interface UIControlRequest {
    /** Session ID */
    sessionId: string;
    /** Action to perform */
    action: UIControlAction;
    /** Target element specification */
    target: UIControlTarget;
    /** Value for fill action */
    value?: string;
    /** 2-64 steps: down, zero or more moves, up/cancel. Browser DOM handlers only. */
    pointer?: UIControlPointerStep[];
    /** Request timeout in milliseconds */
    timeout?: number;
}
/**
 * UI Control result (Client -> Agent)
 */
export interface UIControlResult {
    /** Whether the action was successful */
    success: boolean;
    /** Error message if failed */
    error?: string;
    /** Whether the target element was found */
    elementFound?: boolean;
    /** Action that was performed */
    action?: UIControlAction;
    /** Timestamp of execution */
    timestamp: number;
}
