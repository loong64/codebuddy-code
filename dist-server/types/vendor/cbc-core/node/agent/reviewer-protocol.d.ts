import type { Usage } from '../../../cbc-shared/node/index.js';
import type { SecurityReviewFailureReason, SecurityReviewModelCallPayload, SecurityReviewType } from '@genie/telemetry';
import type { Session } from '../session/session-protocol';
import type { AgentNames } from './agent-names';
import type { AgentPurpose } from './agent-purpose-protocol';
export interface ReviewerRecovery {
    modelSelectionFallback?: 'deepseek_flash_unavailable';
    primaryModelId?: string;
    primaryFailureReason: SecurityReviewFailureReason;
    primaryCircuitOpen?: boolean;
    fallbackModelId?: string;
    fallbackOutcome: 'pending' | 'succeeded' | 'failed' | 'skipped';
    fallbackFailureReason?: SecurityReviewFailureReason;
    fallbackSkippedReason?: 'same_model' | 'caller_missing';
}
export interface ReviewerOneTimeRequest {
    agentName: AgentNames.SECURITY_REVIEWER;
    systemPrompt: string;
    userPrompt: string;
    temperature: number;
    signal?: AbortSignal;
    purpose: AgentPurpose.SecurityReviewer | AgentPurpose.ContentSecurityReviewer;
    /** 只用于解析当前主模型和关联上报，不向审查调用复制历史、工具或权限。 */
    callerSession?: Session;
    /** 首次失败时立即通知，整体超时也能保留回退前的错误。 */
    onRecovery?: (recovery: ReviewerRecovery) => void;
    reviewType: SecurityReviewType;
    /** 可选的内置默认模型系列，仅在用户未指定可用审查模型时生效。 */
    defaultModelFamily?: 'deepseek_flash';
    /** Optional isolated circuit breaker namespace so auxiliary reviews never trip core security review circuits. */
    circuitScope?: string;
    /** Skip falling back to the caller session's primary model on availability errors. */
    disableMainModelFallback?: boolean;
    /** 模型已返回但输出不构成有效结论时返回失败原因，用于判定本次调用是否成功。 */
    validateResult?: (result: ReviewerOneTimeResult) => SecurityReviewFailureReason | undefined;
    /** 每次模型调用结算一次；signal 以 'timeout' 为 reason 中止时记为超时。 */
    onModelCall?: (call: SecurityReviewModelCallPayload, callerSession?: Session) => void;
}
export interface ReviewerOneTimeResult {
    output: string;
    finishReason?: string;
    usage?: Pick<Usage, 'inputTokens' | 'outputTokens'>;
    /** 网关返回的本次模型调用实际积分。 */
    credit?: number;
}
//# sourceMappingURL=reviewer-protocol.d.ts.map