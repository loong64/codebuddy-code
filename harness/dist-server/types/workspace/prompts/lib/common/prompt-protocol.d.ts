import { BehaviorSubject } from 'rxjs';
export declare const PromptManager: unique symbol;
export declare const PromptProvider: unique symbol;
export declare const PromptEvaluator: unique symbol;
export declare const PromptRenderer: unique symbol;
export declare enum PromptRendererPriority {
    Default = 1
}
export declare enum PromptEvaluatorPriority {
    Default = 1
}
export declare enum PromptEvaluateScore {
    Default = 1
}
export interface PromptTemplate {
    name: string;
    template: string;
    /**
     * 标签，用于评估 prompt 适用性
     */
    tags?: string[];
}
export type Prompt = string;
export interface PromptRenderContext {
    variables?: Record<string, any>;
    /**
     * 按"外部原文"处理的变量名：折叠连续空行时跳过它们的值（哨兵保护）。
     *
     * 上下文组成部分（身份文件 / 记忆段落等）不列入，照常参与折叠，满足
     * "上下文段落间只留 1 个空行"的标准；网页正文、命令输出这类外部原文由
     * 调用方显式列入，避免破坏其原有格式（如代码示例里的 PEP8 双空行）。
     */
    preserveVariables?: string[];
    tags?: string[];
}
export interface PromptManager {
    get(name: string, context?: PromptRenderContext): Promise<PromptTemplate | undefined>;
    render(template: string, context: PromptRenderContext): Promise<Prompt | undefined>;
}
export interface PromptProvider {
    productTemplateSubject: BehaviorSubject<PromptTemplate[]>;
    /**
     * Replace this provider's process templates for the current execution.
     * undefined uses the process snapshot; [] explicitly supplies no templates.
     * The result must never be published to the shared template map.
     */
    getScopedTemplates?(): PromptTemplate[] | undefined;
}
export interface PromptEvaluator {
    priority(context: PromptRenderContext): Promise<number>;
    evaluate(promptTemplate: PromptTemplate, context: PromptRenderContext): Promise<number>;
}
export interface PromptRenderer {
    priority(context: PromptRenderContext): Promise<number>;
    render(template: string, context: PromptRenderContext): Promise<Prompt>;
}
