import { type SecurityReviewMetrics } from './security-review-metrics.js';
export declare const TOOL_RISK_APPROVAL_PROVIDER_KEY = "codebuddy.ai/toolRiskApproval";
export declare const TOOL_RISK_EXECUTION_APPROVAL_PROVIDER_KEY = "codebuddy.ai/toolRiskExecutionApproval";
export interface ToolRiskApprovalReview extends SecurityReviewMetrics {
    reviewType: 'tool_call' | 'tool_result';
    coverage?: 'full' | 'partial' | 'none';
    contentPreview?: string;
    ruleId: 'tool_risk_review';
    reasonCode: string;
    summary: string;
    summaryCode?: string;
    allowAlways: boolean;
    recommendedAction?: 'allow_once' | 'cancel';
    assistedMode?: 'manual' | 'silent' | 'risk_hint';
    automaticActionEligible?: boolean;
}
export interface ToolRiskPermissionMetadata {
    review?: ToolRiskApprovalReview;
    executionReapproval?: true;
    operationSummary?: string;
}
export interface ToolRiskApprovalReviewWire extends ToolRiskApprovalReview {
    source: 'tool_risk_review';
}
export interface ToolRiskExecutionReapprovalWire {
    source: 'tool_risk_execution_reapproval';
    allowAlways: false;
}
/** 只投影审批卡片需要的跨进程字段，动作绑定凭据由 Host 留存。 */
export declare function projectToolRiskApprovalReview(value: unknown): ToolRiskApprovalReviewWire | undefined;
/** 解析审批卡片需要的跨进程字段；未知原因码仍保留明确的审核动作。 */
export declare function readToolRiskApprovalReview(value: unknown): ToolRiskApprovalReview | undefined;
export declare function projectToolRiskExecutionReapproval(value: unknown): ToolRiskExecutionReapprovalWire | undefined;
export declare function hasToolRiskExecutionReapproval(value: unknown): boolean;
