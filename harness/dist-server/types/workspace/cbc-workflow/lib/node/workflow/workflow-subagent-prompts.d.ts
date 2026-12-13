/**
 * SubagentPromptBuilder —— 给 workflow 子 agent 拼 system / user prompt。
 *
 * 单一职责:把 spec → {systemPreamble, userPrompt}。
 *
 * systemPreamble 来自 prompt template `workflow-subagent-system-preamble`(变量:`contextLines`、
 * `outputDirective`)。模板缺失时用同义 fallback 文本。
 *
 * 与 Claude Code GUO/kUO/RUO/LUO 四块对齐:
 * - 一段固定的 workflow context header
 * - 一段动态的 contextLines(label/phase/agentType/isolation,缺失行不渲染)
 * - 一段 constraints
 * - 一段 outputDirective(plain text vs schema)
 */
import { PromptManager } from '../../../../prompts/lib/common/index.js';
import { WorkflowSubagentSpec } from './workflow-protocol.js';
export interface BuiltSubagentPrompt {
    /** 注入到 system prompt 末尾的"工作流上下文"段落 */
    systemPreamble: string;
    /** 实际发给 agent 的用户消息 */
    userPrompt: string;
}
export declare class SubagentPromptBuilder {
    protected readonly promptManager: PromptManager;
    buildAsync(spec: WorkflowSubagentSpec): Promise<BuiltSubagentPrompt>;
    /**
     * 同步形式 — 走 fallback 文本(测试 / 容器尚未就绪时使用)。
     * 优先调 buildAsync;只在拿不到容器/PromptManager 时回落。
     */
    build(spec: WorkflowSubagentSpec): BuiltSubagentPrompt;
    private buildSystemPreamble;
    private buildFallbackPreamble;
    private buildContextLines;
    private buildUserPrompt;
}
