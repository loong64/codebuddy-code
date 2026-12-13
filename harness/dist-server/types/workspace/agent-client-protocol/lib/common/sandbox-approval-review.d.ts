import { type SecurityReviewMetrics } from './security-review-metrics.js';
export declare const SANDBOX_REVIEW_PROVIDER_KEY = "codebuddy.ai/sandboxReview";
export declare const SANDBOX_APPROVAL_MODE_PROVIDER_KEY = "codebuddy.ai/sandboxApprovalMode";
export type SandboxApprovalMode = 'pre-exec' | 'post-exec';
export declare function readSandboxApprovalMode(value: unknown): SandboxApprovalMode | undefined;
export interface SandboxApprovalReview extends SecurityReviewMetrics {
    approvalId: string;
    decision?: 'allow' | 'deny';
    reason: string;
}
/** 仅透传卡片展示字段，执行请求与回调留在宿主。 */
export declare function readSandboxApprovalReview(value: unknown): SandboxApprovalReview | undefined;
