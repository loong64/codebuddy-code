/**
 * SDK Type Re-exports and Capability Extensions
 *
 * This file provides:
 * 1. Re-exports of commonly used types from @agentclientprotocol/sdk
 * 2. Extended capability types with codebuddy.ai metadata
 */
import type { AgentCapabilities as SdkAgentCapabilities, ClientCapabilities as SdkClientCapabilities, LoadSessionResponse, NewSessionResponse, PromptRequest, PromptResponse } from '@agentclientprotocol/sdk/unstable' with { 'resolution-mode': 'import' };
import type { ArtifactType } from './types.js';
export type { InitializeRequest, InitializeResponse, NewSessionRequest, NewSessionResponse, LoadSessionRequest, LoadSessionResponse, PromptRequest, PromptResponse, CancelNotification, RequestPermissionRequest, RequestPermissionResponse, SessionNotification, SessionUpdate, ToolCallUpdate, ContentBlock, ToolCallContent, ToolCallStatus, ToolKind, StopReason, SetSessionModeRequest, SetSessionModeResponse, SessionModeState, CurrentModeUpdate, Stream, CreateElicitationRequest, CreateElicitationResponse, CompleteElicitationNotification, ElicitationCapabilities, ElicitationFormMode, ElicitationUrlMode, ElicitationId, } from '@agentclientprotocol/sdk/unstable' with { 'resolution-mode': 'import' };
export type { SdkClientCapabilities, SdkAgentCapabilities };
export type ModelId = string;
export interface ModelInfo {
    _meta?: {
        [key: string]: unknown;
    } | null;
    /** Optional description of the model. */
    description?: string | null;
    /** Unique identifier for the model. */
    modelId: ModelId;
    /** Human-readable name of the model. */
    name: string;
}
export interface SessionModelState {
    _meta?: {
        [key: string]: unknown;
    } | null;
    /** The set of models that the Agent can use */
    availableModels: ModelInfo[];
    /** The current model the Agent is in. */
    currentModelId: ModelId;
}
export interface SetSessionModelRequest {
    _meta?: {
        [key: string]: unknown;
    } | null;
    /** The ID of the model to set. */
    modelId: ModelId;
    /** The ID of the session to set the model for. */
    sessionId: string;
}
export interface SetSessionModelResponse {
    _meta?: {
        [key: string]: unknown;
    } | null;
}
/** session/set_model 的 wire 方法名（本地方言，SDK 0.25 起经 extMethod 回退分发）。 */
export declare const ACP_METHOD_SESSION_SET_MODEL: 'session/set_model';
/** session/set_multitask — CodeBuddy 方言，经 extMethod 分发。 */
export declare const ACP_METHOD_SESSION_SET_MULTITASK: 'session/set_multitask';
export interface SetMultitaskRequest {
    sessionId: string;
    enabled?: boolean;
}
export interface SetMultitaskResponse {
    ok: boolean;
    on: boolean;
    already: boolean;
    agentName?: string;
    message?: string;
}
export declare function buildSetMultitaskParams(sessionId: string, enabled?: boolean): SetMultitaskRequest;
export declare function isMultitaskSupportAdvertised(capabilities?: {
    multitaskSupport?: unknown;
} | null): boolean;
/**
 * 非用户发起的 turn 开始通知。不新增 sessionUpdate 类型，走既有
 * `session_info_update` + `_meta`（与 teamUpdate / compact-cancelled 同款）。
 *
 * 协调器 wakeup / 后台通知 drain 在 `session/prompt` 已返回、会话 idle 之后
 * 仍会再跑一轮。没有这条通知时，Request 模型只能靠「idle + 陌生 requestId」猜测。
 */
export declare const ACP_META_UNSOLICITED_TURN: 'codebuddy.ai/unsolicitedTurn';
/**
 * Carries the opaque `choices[0].delta.extra_fields._meta` object verbatim (display metadata).
 *
 * Agent CLI is a blind conduit: it forwards only the `_meta` subtree, never naming any inner
 * key, so provider-private siblings (e.g. `extra_fields.reasoning_detail`) are NOT exposed.
 * Frontend reads `_meta['codebuddy.ai/modelExtraFieldsMeta'].<gatewayKey>`.
 */
export declare const ACP_META_MODEL_EXTRA_FIELDS_META: 'codebuddy.ai/modelExtraFieldsMeta';
export type UnsolicitedTurnReason = 'background_drain';
export interface UnsolicitedTurnAnnouncement {
    requestId: string;
    reason: UnsolicitedTurnReason;
}
export declare function buildUnsolicitedTurnUpdate(requestId: string, reason?: UnsolicitedTurnReason): {
    sessionUpdate: 'session_info_update';
    _meta: {
        [ACP_META_UNSOLICITED_TURN]: UnsolicitedTurnAnnouncement;
        'codebuddy.ai/requestId': string;
    };
};
export declare function readUnsolicitedTurn(update: unknown): UnsolicitedTurnAnnouncement | undefined;
export type NewSessionResponseWithModels = NewSessionResponse & {
    models?: SessionModelState | null;
};
export type LoadSessionResponseWithModels = LoadSessionResponse & {
    models?: SessionModelState | null;
};
export type PromptRequestWithIds = PromptRequest & {
    messageId?: string | null;
};
export type PromptResponseWithIds = PromptResponse & {
    userMessageId?: string | null;
};
export declare const PROTOCOL_VERSION: 1;
export declare const ACP_METHOD_ELICITATION_CREATE: 'elicitation/create';
export declare const ACP_METHOD_ELICITATION_COMPLETE: 'elicitation/complete';
/**
 * Payload carried in CreateElicitationRequest._meta['codebuddy.ai'].
 *
 * toolCallId 已有官方位置（ElicitationSessionScope.toolCallId）；form 模式
 * 仍没有官方 elicitationId 字段，关联 id 与渲染载荷继续走官方 _meta 扩展槽。
 */
export interface ElicitationCodebuddyMeta {
    /** Correlation id for the elicitation (also the synthetic card block id on the client). */
    elicitationId: string;
    /** The suspended tool call this elicitation belongs to, when known. */
    toolCallId?: string;
    /** WeChat-Pay card payload (present when the elicitation renders a payment card). */
    weixinpay?: WeixinpayElicitationPayload;
    /**
     * 终态结果（挂在 elicitation/complete 通知的 _meta 上）。host 侧查单
     * （weixinpay_query_pay）拿到终态后随 complete 通知下发，客户端据此把
     * 卡片翻成「支付成功（金额）/ 支付未完成 / 已结束」而非一律按取消处理。
     */
    weixinpayResult?: WeixinpayElicitationResult;
}
/** host 查单得到的支付终态，随 elicitation/complete 下发给渲染层。 */
export interface WeixinpayElicitationResult {
    /** paid=支付成功(渲染结果卡) failed=支付未完成 pending=窗口结束未确认 */
    kind: 'paid' | 'failed' | 'pending';
    /** 支付金额(元，服务端 ui.pay_amount，仅 paid 时可能有)。 */
    payAmount?: string;
    /** 结果标题(服务端 ui.title，如 '支付成功')。 */
    title?: string;
}
/**
 * Renderer-facing data for the WeChat-Pay elicitation card.
 *
 * 字段直接对应 weixinpay 插件 weixinpay_pay 返回的 PayService result
 * `data.ui`（MCP 0.5.20+）。绑定与支付现在是同一张卡：未绑定时
 * `isRegistered=false`，按钮/提示文案由服务端 `confirm_text`/`scan_tip` 给出
 * （"绑定并授权支付" / "授权支付"），不再分 instant/bind 两种卡。
 */
export interface WeixinpayElicitationPayload {
    /** 是否已绑定 AI 专属卡（data.ui.is_registered）。决定服务端给的文案。 */
    isRegistered: boolean;
    /** 支付/绑定 web 链接（data.ui.web_url）。客户端据此渲染 PC 扫码二维码。 */
    webUrl: string;
    /** 微信 scheme 跳转链接（data.ui.scheme_url）。点击可在微信内直接打开。 */
    schemeUrl: string;
    /** 卡片标题（data.ui.title），如 'AI专属卡'。 */
    title: string;
    /** 主按钮文案（data.ui.confirm_text）：'授权支付' / '绑定并授权支付'。 */
    confirmText: string;
    /** 扫码提示（data.ui.scan_tip）：'微信扫码授权支付' / '微信扫码绑定并授权支付'。 */
    scanTip: string;
    /** 取消按钮文案（data.ui.cancel_text）。 */
    cancelText: string;
    /** 合并的支付 URL 笔数（可选，展示用）。 */
    payUrlCount?: number;
}
export declare function loadAcpSdk(): Promise<typeof import("@agentclientprotocol/sdk/unstable", { with: { "resolution-mode": "import" } })>;
/**
 * Configuration for a specific artifact type
 */
export interface ArtifactTypeConfig {
    /** Whether this artifact type is enabled */
    enabled?: boolean;
}
/**
 * Artifacts configuration in codebuddy.ai extension
 */
export type ArtifactsConfig = {
    [K in ArtifactType]?: ArtifactTypeConfig;
};
/**
 * codebuddy.ai extension capabilities for Client
 * Symmetric with CodebuddyAgentMeta for capability negotiation
 */
export interface CodebuddyClientMeta {
    /** Artifact types the client supports receiving */
    artifacts?: ArtifactsConfig;
    /** Whether the client supports checkpoint notifications */
    checkpoint?: boolean;
    /**
     * Whether the client supports handling AskUserQuestion tool via extMethod.
     * When true, AskUserQuestion requests will be sent to the client via
     * the '_codebuddy.ai/question' extMethod instead of being handled locally.
     */
    question?: boolean;
    /**
     * Whether the client can render ACP v2 terminal output
     * (`terminal_update`, see the v2 terminal-output RFD).
     *
     * The RFD is still a draft and `terminal_update` is not part of the v1 SDK
     * SessionUpdate union, so the agent gates pushing on this bit: clients that do
     * not declare it keep the pre-v2 behaviour exactly.
     *
     * It has to live under `_meta` rather than as a top-level `clientCapabilities`
     * field: `initialize` is validated inbound with `zInitializeRequest.parse()`, and
     * `zClientCapabilities` is a fixed `z.object` — zod strips unknown top-level keys,
     * so the flag would be silently dropped. `_meta` is declared as a free-form
     * record and passes through intact.
     *
     * Note this is NOT the standard `clientCapabilities.terminal` boolean, which
     * declares v1 client-owned terminals and would make the agent proxy Bash through
     * `terminal/create` instead — the opposite ownership semantics.
     */
    terminalOutput?: boolean;
    /**
     * Whether the client can render streamed terminal output bytes
     * (`terminal_output_chunk` plus `terminal_update.output`, see the v2
     * terminal-output RFD).
     *
     * This is deliberately a separate bit from {@link terminalOutput} rather than an
     * extension of it. Existing clients already declare `terminalOutput: true` but
     * only understand the `terminal_update` shape, and the receiving side has no zod
     * validation that would reject an unknown `sessionUpdate` — so streaming chunks to
     * them would deliver frames their dispatch chain does not handle.
     *
     * With two bits the agent and each client can ship independently: a client that
     * declares only the old bit receives no output bytes at all and behaves exactly as
     * before. Clients flip this bit once their rendering path is in place.
     */
    terminalOutputChunk?: boolean;
}
/**
 * codebuddy.ai extension capabilities for Agent
 */
export interface CodebuddyAgentMeta {
    /** Artifact types the agent can produce */
    artifacts?: ArtifactsConfig;
    /** Whether the agent supports checkpoint notifications */
    checkpoint?: boolean;
}
/**
 * Client capabilities with codebuddy.ai extensions
 */
export interface ClientCapabilities extends SdkClientCapabilities {
    /** Extension methods the client can handle (e.g., '_codebuddy.ai/*') */
    extensions?: string[];
    _meta?: {
        'codebuddy.ai'?: CodebuddyClientMeta;
        [key: string]: unknown;
    } | null;
}
/**
 * Agent capabilities with codebuddy.ai extensions
 */
export interface AgentCapabilities extends SdkAgentCapabilities {
    /** Extension methods supported by this agent (e.g., '_codebuddy.ai/*') */
    extensions?: string[];
    _meta?: {
        'codebuddy.ai'?: CodebuddyAgentMeta;
        [key: string]: unknown;
    } | null;
}
