import type { ContentReviewReasonCode, ToolRiskApprovalReasonCode } from '../../../../../agent-client-protocol/lib/common/index.js';
import type { SandboxCorrelationFields } from './sandbox.js';
export type SecurityReviewType = 'tool_call' | 'tool_result' | 'sandbox';
export declare const SECURITY_REVIEW_SANDBOX_INTERCEPT_TYPES: readonly ['file-rule-ask', 'command-rule-ask', 'network-rule-ask'];
export type SecurityReviewSandboxInterceptType = typeof SECURITY_REVIEW_SANDBOX_INTERCEPT_TYPES[number];
export declare const SECURITY_REVIEW_CONFIG_SYNC_FAILED_EVENT = "sandbox.security_review.config_sync.failed";
/** tool_result 上报具体内容风险类别（content_*），不报审批卡片用的 content_injection。 */
export type SecurityReviewReasonCode = ToolRiskApprovalReasonCode | ContentReviewReasonCode;
export type SecurityReviewFailureReason = 'reviewer_unable' | 'timeout' | 'content_filter' | 'model_unavailable' | 'authentication_failed' | 'quota_exhausted' | 'context_too_large' | 'schema_invalid' | 'circuit_open' | 'cancelled' | 'reviewer_error' | 'module_load_failed';
export type SecurityReviewNotRunReason = 'projector_missing' | 'schema_mismatch' | 'empty_projection' | 'projection_error' | 'action_incomplete' | 'cancelled_before_request' | 'context_too_large' | 'unsupported_content' | 'budget_exhausted' | 'trusted_builtin_code' | 'scheduled_execution';
interface SecurityReviewPayloadBase extends SandboxCorrelationFields {
    reviewType: SecurityReviewType;
    toolName: string;
}
/**
 * 一次 Reviewer 模型调用的终态；attempt=2 只出现在首个模型失败后的降级调用。
 * 关联字段取自发起审查的会话，不含 toolCallId。
 */
export interface SecurityReviewModelCallPayload extends SandboxCorrelationFields {
    reviewType: SecurityReviewType;
    attempt: 1 | 2;
    /** 仅降级调用携带：首选模型不可选，或首个模型调用的失败原因。 */
    fallbackReason?: SecurityReviewFailureReason | 'deepseek_flash_unavailable';
    /** 未解析到模型时为空，此时 failureReason=model_unavailable。 */
    modelId?: string;
    /** 请求已发出时的 X-Request-ID；未发出时为空。 */
    requestId?: string;
    outcome: 'succeeded' | 'failed';
    failureReason?: SecurityReviewFailureReason;
    durationMs: number;
    inputTokens?: number;
    outputTokens?: number;
    totalTokens?: number;
    /** 网关返回的本次调用实际积分；网关未返回时为空。 */
    credit?: number;
}
export interface SecurityReviewToolCallPayload extends SecurityReviewPayloadBase {
    outcome: 'allow' | 'block' | 'unavailable' | 'not_run' | 'host_denied';
    reasonCode?: SecurityReviewReasonCode;
    failureReason?: SecurityReviewFailureReason;
    notRunReason?: SecurityReviewNotRunReason;
    permissionDecision?: 'allow' | 'ask' | 'deny';
    hostDisposition?: 'continue' | 'ask' | 'deny';
    durationMs: number;
    promptVersion?: string;
    projectionVersion?: string;
    modelProfileVersion?: string;
    /** 本次审核的任一模型调用已分配 requestId（进入请求组装，绝大多数情况下即已发出）。 */
    requestAttempted: boolean;
    /** 仅 reviewType=sandbox：被审查的沙箱规则审批类型。 */
    interceptType?: SecurityReviewSandboxInterceptType;
}
export interface SecurityReviewApprovalPayload extends SecurityReviewPayloadBase {
    decision: 'allow_once' | 'cancel';
    /** Reviewer 给出的建议；Reviewer 没有结论时为空。 */
    recommendedAction?: 'allow_once' | 'cancel';
    reasonCode?: SecurityReviewReasonCode;
    assistedMode?: 'manual' | 'silent' | 'risk_hint';
    automatic?: boolean;
    outcome?: 'applied' | 'failed';
    failureReason?: 'permission_mode_blocked' | 'pending_missing' | 'option_unavailable' | 'state_changed' | 'apply_failed' | 'cancelled';
}
export type SecurityReviewResultProtectionPayload = SecurityReviewPayloadBase & ({
    outcome: 'wrapped';
    resultWrapperVersion: string;
    failureReason?: never;
} | {
    outcome: 'failed';
    resultWrapperVersion: string;
    failureReason: 'serialization_error' | 'wrapper_error' | 'identity_record_failed' | 'request_format_unsupported';
});
export {};
