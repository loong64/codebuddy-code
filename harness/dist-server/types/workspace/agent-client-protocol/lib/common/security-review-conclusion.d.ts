import { ContentReviewReasonCode } from './security-review-reason-code.js';
export interface SecurityReviewConclusion {
    scope: 'sandbox' | 'sensitive' | 'tool_call' | 'tool_result';
    decision: 'allow' | 'deny';
    decidedBy: 'ai';
    reason?: string;
    credit?: number;
    entryCount?: number;
    contentPreview?: string;
    reasonCode?: ContentReviewReasonCode;
}
export declare function readSecurityReviewConclusions(value: unknown): SecurityReviewConclusion[] | undefined;
