import { type BuildToolRiskReviewContextInput, type ToolRiskReviewContext } from './review-context';
/** 按各块最新码点长度重算 recentToolCallTurns 与 totalCodePoints。 */
export declare function recomputeContextLengths(context: ToolRiskReviewContext): void;
/** 按低优先级顺序裁剪上下文，优先裁剪低信任助手背景，保护用户原话与待审动作。 */
export declare function trimLowestPriorityContext(context: ToolRiskReviewContext, removeCodePoints: number): boolean;
export declare function buildToolRiskReviewContext(input: BuildToolRiskReviewContextInput): ToolRiskReviewContext;
