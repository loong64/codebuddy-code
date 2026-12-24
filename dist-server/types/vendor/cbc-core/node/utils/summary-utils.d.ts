import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { CompactCandidate } from '../context/compact-history-writer';
import type { PromptRenderer } from '../context/context-protocol';
/**
 * 当 compact agent 的输出文本里不存在符合协议的摘要(<summary>…</summary> 或
 * <conversation_history_summary>…</conversation_history_summary>)、或抽出的正文为空时,
 * 由 SummaryUtils.requireCompactSummaryFromText 抛出。
 *
 * 调用方(ContextCompactSummarizer)用它短路 sendContinueMessage,这是阻断
 * "compact → 无摘要 → continue → 再触发阈值 → compact" 循环的唯一闸门。
 *
 * 注:之前曾把同名错误类放在 history-utils.ts(配套 requireCompactSummaryFromHistory),
 * 但扫 history 会读到 **上一次** 成功的摘要,无法识别"本次 compact 失败但历史里有旧摘要"
 * 的场景。现在改从本次 RunResult.finalOutput 直读,错误类下沉到 summary-utils 与文本工具同处。
 */
export declare class CompactSummaryNotFoundError extends Error {
    readonly isCompactNoSummary: true;
    constructor(message?: string);
}
/** 统一生成与回放摘要。模型正文是普通文本，其中引用的标签不是控制信息。 */
export declare abstract class SummaryUtils {
    /** PreMessage 和 MaxToken 共用九段式模板，保留调用方的附加指令。 */
    static renderSummaryPrompt(renderer: PromptRenderer, instructions?: string): Promise<string>;
    /** 历史消息加外壳，Hook 和 ACP 直接使用原文。 */
    static modelSummaryCandidate(summary: string): CompactCandidate & {
        readonly summary: string;
    };
    /** Mod 可替换压缩结果，只有实际提交内容与候选一致时才使用未包装的原文。 */
    static committedSummaryText(items: readonly AgentInputItem[], candidate?: CompactCandidate & {
        readonly summary?: string;
    }): string;
    /** 展示层允许没有协议外壳的普通文本。 */
    static extractSummaryContent(text: string): string;
    /** 与正文提取共用协议判定，不能仅凭正文内的 HTML 标题认定压缩成功。 */
    static hasCompactOutputStructure(text: string): boolean;
    /**
     * 只识别整条消息的外壳。历史里的模型摘要原样回放；旧 agent 的原始输出
     * 还需校验草稿后的摘要非空，且不能用工程压缩结果代替。
     */
    static extractCompactSummaryFromText(text: string | undefined | null, source?: 'history' | 'legacy-agent'): string | undefined;
    /** 仅供旧 compact agent 校验本次输出。新策略不走此入口，工程压缩也不算该 agent 的成功输出。 */
    static requireCompactSummaryFromText(text: string | undefined | null): string;
    /**
     * 将 summary 内容包装成完整的上下文恢复格式（后端注入用）。
     */
    static wrapSummaryWithContext(summaryContent: string, transcriptPath: string): string;
    /**
     * 从 assistant 消息的 content 数组中提取文本内容。
     * 支持两种格式：
     * - [{ type: 'output_text', text: '...' }] (OpenAI Agents SDK 格式)
     * - [{ type: 'text', text: '...' }] (实际 compact 输出格式)
     */
    static extractTextFromAssistantContent(content: unknown): string;
}
//# sourceMappingURL=summary-utils.d.ts.map