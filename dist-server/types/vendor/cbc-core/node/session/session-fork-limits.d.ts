/**
 * `session/fork` 的复制预算。
 *
 * 预算只统计**真正会被复制进新会话的内容**：`atMessageId` 选中的 root 历史前缀、
 * 由它可达且会被复制的子 Agent 前缀，以及它们的持久化元数据。整份 root jsonl 里
 * 未被选中的轮次不计费 —— 长会话从任意轮次分叉都不该因为文件尾部而失败（#204586）。
 *
 * 读取侧的独立防线不在这里：单个源文件仍受 {@link SessionForkLimits.maxSourceBytes}
 * 的逐文件上限约束，子 Agent 转录另有同值的合计读取上限，避免为了统计口径放宽内存。
 */
export type SessionForkSubagentOverflow = 'reject' | 'root-only';
export interface SessionForkLimits {
    /** 复制进新会话的历史条数上限（root 前缀 + 子 Agent 前缀）。 */
    readonly maxHistoryItems: number;
    /**
     * 复制进新会话的源字节上限（root 前缀 + 子 Agent 前缀 + 子 Agent meta）。
     * 同时充当单个源文件的读取上限，以及子 Agent 转录的合计读取上限。
     */
    readonly maxSourceBytes: number;
    /** 一次分叉深拷贝的子会话（去重后）数量上限。 */
    readonly maxSubagentNodes: number;
    /** 子会话引用边数量上限（同一子会话被多次引用会累加）。 */
    readonly maxSubagentEdges: number;
    /**
     * 子 Agent 节点或边超过上限时的行为。`reject`（默认）拒绝分叉并返回预算错误；
     * `root-only` 仅分叉主对话，保留工具结果，不复制子会话。
     */
    readonly subagentOverflow: SessionForkSubagentOverflow;
}
/** 环境变量可覆盖的子 Agent 预算默认值；优先级为显式参数 > 环境变量 > 内置默认。 */
export declare const SESSION_FORK_LIMIT_ENV: Readonly<{
    maxSubagentEdges: "CBC_FORK_MAX_SUBAGENT_EDGES";
    maxSubagentNodes: "CBC_FORK_MAX_SUBAGENT_NODES";
    subagentOverflow: "CBC_FORK_SUBAGENT_OVERFLOW";
}>;
export declare const DEFAULT_SESSION_FORK_LIMITS: Readonly<SessionForkLimits>;
/** 把宿主覆盖值收敛成完整预算；未给出的字段沿用环境变量或内置默认值。 */
export declare function resolveSessionForkLimits(overrides?: Partial<SessionForkLimits> | null): SessionForkLimits;
//# sourceMappingURL=session-fork-limits.d.ts.map