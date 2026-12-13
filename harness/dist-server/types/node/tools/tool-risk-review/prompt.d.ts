import { type ToolActionProjection } from './protocol';
import { type ToolRiskReviewContext } from './review-context';
/** 构建审查策略；规则正文在有独立预算的 user prompt 中完整传递，不在 system prompt 重复注入。 */
export declare function buildToolRiskReviewSystemPrompt(customRules?: readonly string[]): string;
export declare const TOOL_RISK_REVIEW_SYSTEM_PROMPT: string;
export declare function buildToolRiskReviewUserPrompt(context: ToolRiskReviewContext, summaryLanguage?: 'zh-CN' | 'en', customRules?: readonly string[]): string;
export declare function isToolRiskProjectionComplete(projection: ToolActionProjection, hostFacts?: ToolRiskReviewContext['hostFacts'], customRules?: readonly string[]): boolean;
