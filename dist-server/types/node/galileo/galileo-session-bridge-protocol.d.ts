/**
 * GalileoSessionBridge 协议半边（token + 契约类型）。
 *
 * 从实现文件分离（step-3 galileo exit 归位）：session-manager/tool-hook-manager
 * 等图内消费方引本文件——实现文件不再被图内深引，galileo 桶可整体出闭包。
 */
export declare const GalileoSessionBridge: unique symbol;
/** 一次前台 HTML 编辑脚本调用。只传标量，不传命令、路径、事务或脚本输出。 */
export interface LibraryHtmlEditStage {
    toolName: 'Bash' | 'PowerShell';
    callId: string;
    stage: 'prepare' | 'precheck' | 'save';
    outcome: 'success' | 'unconfirmed' | 'unknown';
    receipt: 'valid' | 'error' | 'missing' | 'truncated' | 'invalid';
    durationMs: number;
    timingSource: 'shell_wall' | 'tool';
    observedAtMs: number;
    /** 准备阶段的定位结果，未命中不等于复杂编辑。 */
    selectionType?: 'static' | 'dynamic' | 'unknown';
    selectionStatus?: 'ready_to_edit' | 'needs_context' | 'unmatched' | 'unknown';
    preparedFileCount?: number;
    /** 仅统计已提交的修改，预检不重复计数。 */
    changedFileCount?: number;
    addedLines?: number;
    deletedLines?: number;
    /** 仅新版本脚本的成功回执包含，缺失值不按零计。 */
    downloadMs?: number;
    downloadBytes?: number;
    uploadMs?: number;
    uploadBytes?: number;
    commitMs?: number;
}
/**
 * 会话遥测快照 —— 来自 session.telemetry，必须在 reportChatRequestResponseTelemetry **之前**抓取
 * （那个方法末尾会清空 session.telemetry，之后取值会全部 undefined）。
 */
export interface SessionTelemetrySnapshot {
    modelId?: string;
    modelName?: string;
    currentTurn?: number;
    traceId?: string;
}
/** Session 的最小契约（只取 bridge 需要的字段，避免引入 session-protocol 的循环依赖） */
export interface SessionLike {
    id: string;
    conversationRequestId?: string;
    /** Renderer 透传的全链路业务关联 ID（仅 desktop 入口有；裸 CLI / IDE 为 undefined） */
    promptRequestId?: string;
    messageId?: string;
    traceId?: string;
    agentName?: string;
    agentPurpose?: string;
    history?: readonly unknown[];
    hasCompactedHistory?: boolean;
    meta?: Record<string, unknown>;
    telemetry?: {
        modelId?: string;
        modelName?: string;
        traceId?: string;
        currentTurn?: number;
    };
    conversationRequestRootSpan?: {
        addEvent(name: string, attributes?: Record<string, string | number | boolean>): void;
    };
    _toolSpans?: Map<string, {
        addEvent(name: string, attributes?: Record<string, string | number | boolean>): void;
    }>;
}
/** 模型响应元信息（由 session-manager 持有，传入 bridge 用于补充 finishReason） */
export interface ModelResponseLike {
    finishReason?: string;
}
export interface GalileoSessionBridge {
    emitLibraryHtmlEditStage(session: SessionLike, params: LibraryHtmlEditStage): void;
    /** LLM request 已发出、开始处理响应时调用 → reporter.reportRequestStart */
    emitRequestStart(session: SessionLike, snapshot: SessionTelemetrySnapshot | undefined): void;
    /** Task 级成功 → reporter.reportRequestSuccess */
    emitRequestSuccess(session: SessionLike, snapshot: SessionTelemetrySnapshot | undefined, modelResponse?: ModelResponseLike): void;
    /** Task 级失败 → reporter.reportRequestError */
    emitRequestError(session: SessionLike, snapshot: SessionTelemetrySnapshot | undefined, error: unknown, modelResponse?: ModelResponseLike): void;
    /** Message 级失败 → reporter.reportMessageError */
    emitMessageError(session: SessionLike, snapshot: SessionTelemetrySnapshot | undefined, error: unknown): void;
    /**
     * Message 级成功 → reporter.reportMessageSuccess
     *
     * 与 emitRequestSuccess 不同：message 级成功上报点位于 stream 处理过程中，
     * 此时 session.telemetry 尚未被清理，可以直接读取，因此不强制要求传 snapshot。
     */
    emitMessageSuccess(session: SessionLike): void;
    /**
     * Message 级开始 → reporter.reportMessageStart
     *
     * 触发时机：LLM request 已发出、开始处理响应流之前。
     * 由 session-manager 在 resultSubject 收到结果后尽早调用，不等待首个 chunk。
     */
    emitMessageStart(session: SessionLike): void;
    /** Tool 调用开始（PreToolUse） → reporter.reportToolStart */
    emitToolStart(session: SessionLike, params: ToolEmitParams): void;
    /** Tool 调用成功（PostToolUse 且 response 非 error） → reporter.reportToolSuccess */
    emitToolSuccess(session: SessionLike, params: ToolEmitParams & {
        durationMs: number;
    }): void;
    /**
     * Skill 工具调用业务粒度日志 → `wb.skill.execute`。
     * 关联键复用 buildToolBaseEventFields（与 agent.tool.*_detail 同源），再追加
     * skill_name / outcome / duration_ms，使单次 skill 调用可归属到具体会话。
     */
    emitSkillExecute(session: SessionLike, params: {
        skillName: string;
        outcome: 'success' | 'failed';
        durationMs: number;
        callId: string;
    }): void;
    /**
     * PDF 远程解析页数日志 → `wb.pdf.parse`，供客户端侧页数对账使用。
     * 关联键复用 buildToolBaseEventFields，再追加 pages / outcome / duration_ms / tool_name。
     */
    emitPdfParse(session: SessionLike, params: {
        toolName: string;
        pages: number;
        outcome: 'success' | 'failed';
        durationMs: number;
        callId: string;
    }): void;
    /**
     * Tool 调用失败 → reporter.reportToolError。
     * 失败来源 errorSource：'thrown'（PostToolUseFailure）/ 'response_flag'（PostToolUse + is_error）。
     */
    emitToolError(session: SessionLike, params: ToolEmitParams & {
        durationMs: number;
        errorType: string;
        errorMessage: string;
        errorSource: 'thrown' | 'response_flag';
    }): void;
    /** 把 Galileo detail 事件同步写入当前 @genie/telemetry span，便于 Trace 后台同屏查看。 */
    addRequestSuccessSpanEvent(session: SessionLike, snapshot: SessionTelemetrySnapshot | undefined, modelResponse?: ModelResponseLike): void;
    addRequestErrorSpanEvent(session: SessionLike, snapshot: SessionTelemetrySnapshot | undefined, error: unknown, modelResponse?: ModelResponseLike): void;
    addMessageSuccessSpanEvent(session: SessionLike): void;
    addMessageErrorSpanEvent(session: SessionLike, snapshot: SessionTelemetrySnapshot | undefined, error: unknown): void;
    addToolStartSpanEvent(session: SessionLike, params: ToolEmitParams): void;
    addToolSuccessSpanEvent(session: SessionLike, params: ToolEmitParams & {
        durationMs: number;
    }): void;
    addToolErrorSpanEvent(session: SessionLike, params: ToolEmitParams & {
        durationMs: number;
        errorType: string;
        errorMessage: string;
        errorSource: 'thrown' | 'response_flag';
    }): void;
    /** 磁盘 JSONL 历史加载完成后上报 `session.history.load`（Log + Trace） */
    emitSessionHistoryLoad?(session: SessionLike, info: SessionHistoryLoadEmitParams): void;
    /** 上下文压缩（手动 / 自动 / 插件）完成后上报 `agent.context.compact`（Log + Trace） */
    emitContextCompact?(session: SessionLike, info: SessionContextCompactEmitParams): void;
    /** 同会话内有效模型变化时上报 `session.model.switch`（Log + Trace） */
    emitSessionModelSwitch?(session: SessionLike, info: SessionModelSwitchEmitParams): void;
    /** 历史回退 / 分叉（checkpoint_revert / resend_edit / user_rewind）后上报 `session.history.rewind`（Log + Trace） */
    emitSessionHistoryRewind?(session: SessionLike, info: SessionHistoryRewindEmitParams): void;
}
export interface SessionHistoryLoadEmitParams {
    outcome?: 'success' | 'failed_budget_bytes' | 'failed_budget_items';
    truncated: boolean;
    truncateReason?: 'none' | 'compact_boundary' | 'clear_boundary' | 'rewind_branch' | 'tail_cap' | 'explicit_limit';
    loadedItemCount: number;
    rawItemCount: number;
    fileSizeBytes: number;
    loadMode: 'execution' | 'default_cap' | 'explicit_limit' | 'compact_boundary';
    trigger: 'cold_resume' | 'explicit_open' | 'rewind' | 'subagent_load';
}
export interface SessionContextCompactEmitParams {
    trigger: 'manual' | 'auto' | 'plugin';
    outcome: 'success' | 'failed' | 'skipped';
    itemsBefore: number;
    itemsAfter: number;
    durationMs: number;
}
export interface SessionModelSwitchEmitParams {
    fromModel: string;
    toModel: string;
    conversationRequestId?: string;
}
export interface SessionHistoryRewindEmitParams {
    trigger: 'checkpoint_revert' | 'resend_edit' | 'user_rewind';
    itemsKept: number;
}
/** Tool emit 共享参数（hook 已知字段） */
export interface ToolEmitParams {
    toolName: string;
    callId: string;
    /** 仅 toolName === 'Skill' 时有意义：具体 skill 名，用于 capability_id 下钻 */
    skillId?: string;
    /**
     * connector 真实 serverShortName（来自 PostToolUse 时 tool_response._meta['workbuddy.ai/connectorServer']）。
     * 提供时把 connector capability_id 从占位 connector-proxy 升级为真实 id。
     */
    connectorServer?: string;
    /**
     * 当 toolName === 'DeferExecuteTool' 时，实际被代理的目标工具名。
     * 从 tool_input.toolName 提取，用于 Galileo 下钻区分 DeferExecuteTool 调了哪个真实工具。
     */
    targetToolName?: string;
    /** 稳定错误码（纯数字字符串，如 '1001'），值来自 ToolErrorCode 枚举 */
    toolErrorCode?: string;
    /** 稳定错误名（如 'ReadFileNotFoundError'） */
    toolErrorName?: string;
    /** 可读错误原因（如 '文件不存在'） */
    errorReason?: string;
    /** 多媒体工具消耗积分（ImageGen / VideoGen / ViewImage） */
    credit?: number;
    /** 多媒体工具类型归一 */
    mediaKind?: 'image_gen' | 'video_gen' | 'view_image';
    /** ViewImage 识图路径 */
    imageInputMode?: 'relay' | 'direct' | 'omit';
    /** 多媒体工具实际调用模型 */
    mediaModel?: string;
}
