import { PromptEvaluator, PromptRenderContext, PromptTemplate } from './prompt-protocol.js';
export declare class DefaultPromptEvaluator implements PromptEvaluator {
    priority(context: PromptRenderContext): Promise<number>;
    evaluate(promptTemplate: PromptTemplate, context: PromptRenderContext): Promise<number>;
    private calculateIntersectionCount;
}
