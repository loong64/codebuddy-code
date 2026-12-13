export interface CodeEditTelemetry {
    /** 语言 ID */
    languageId: string;
    /** 变更来源: all/completion/nes/agent/apply */
    source: 'all' | 'completion' | 'nes' | 'agent' | 'apply' | 'edit' | 'ask';
    /** 变更文件数 */
    fileCount: number;
    /** 变更行数 */
    lineCount: number;
    /** 变更字符数 */
    characterCount: number;
    /** 行为类型 */
    action?: 'reject';
    /**
     * 跟踪 ID：当该事件由 agent 请求流程触发时，与同次请求的其他事件
     * （`chat_request_send` 等）共享同一个值。其他触发来源（completion /
     * apply / edit 等）可能不提供此字段。
     */
    traceId?: string;
}
export declare enum CodeEditSource {
    All = "all",
    Completion = "completion",
    Nes = "nes",
    Agent = "agent",
    Apply = "apply",
    Edit = "edit",
    Ask = "ask"
}
