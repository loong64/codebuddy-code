import { type Session } from '../../../vendor/cbc-core/node/index.js';
import type { ToolRiskReviewHostFacts } from '../../../workspace/product/lib/common/index.js';
import type { ToolActionProjection } from './protocol';
export declare const REVIEW_CONTEXT_BUDGETS: {
    readonly trustedUserIntent: 4000;
    readonly priorUserContext: 1500;
    readonly projectInstructions: 2000;
    readonly conversationBackground: 2000;
    readonly projection: 8000;
    readonly recentToolCallTurns: 2000;
    readonly total: 16000;
};
export type ReviewContextTrust = 'trusted_user_intent' | 'prior_user_context' | 'background_only' | 'action_to_review' | 'action_history_only';
export interface LengthPrefixedReviewContextBlock {
    trust: ReviewContextTrust;
    codePoints: number;
    content: string;
}
export interface ToolRiskReviewContext {
    hostFacts?: ToolRiskReviewHostFacts;
    trustedUserIntent?: LengthPrefixedReviewContextBlock;
    priorUserContext?: LengthPrefixedReviewContextBlock;
    projectInstructions?: LengthPrefixedReviewContextBlock;
    conversationBackground?: LengthPrefixedReviewContextBlock;
    projection: LengthPrefixedReviewContextBlock;
    recentToolCallTurns: {
        trust: 'action_history_only';
        codePoints: number;
        items: LengthPrefixedReviewContextBlock[];
    };
    totalCodePoints: number;
}
export interface BuildToolRiskReviewContextInput {
    session: Pick<Session, 'history'>;
    hostFacts?: ToolRiskReviewHostFacts;
    projectInstructions?: string;
    projection: ToolActionProjection;
    recentToolCallTurns: readonly ToolActionProjection[];
}
export declare function truncateCodePoints(value: string, maxCodePoints: number): string;
export declare function extractDirectUserContext(session: Pick<Session, 'history'>): {
    trustedUserIntent: string;
    priorUserContext: string;
};
/**
 * 提取低信任助手背景发言，与用户直接授权隔离。
 * 仅用于消解用户简短回复对前序提议的指代，不赋予额外授权。
 */
export declare function extractAssistantBackground(session: Pick<Session, 'history'>): string;
