import { Prompt, PromptRenderContext, PromptRenderer } from './prompt-protocol.js';
export type Context = Record<string, any>;
/**
 * 收敛提示词里的连续空行：>=3 个连续换行压成 1 个空行（LF / CRLF 输入都折叠）。
 *
 * 模板里的条件标签常独占一行，标签消失后相邻文本片段的换行会叠加成多空行
 * （#102340）。只对模板骨架文本调用（见 {@link renderFoldingSkeleton}），变量带入的
 * 外部原文由哨兵保护跳过（见 VARIABLE_GUARD）。变量内容可能来自 Windows 侧（CRLF），
 * 换行匹配必须兼容 \r\n。
 */
export declare function collapseExcessBlankLines(text: string): string;
export declare class DefaultPromptRenderer implements PromptRenderer {
    private templateCache;
    private nunjucksModule;
    private nunjucksLoading;
    private env;
    priority(context: PromptRenderContext): Promise<number>;
    render(template: string, context: PromptRenderContext): Promise<Prompt>;
    private ensureNunjucks;
    private getCompiledTemplate;
}
