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
export interface SessionForkLimits {
    /** 复制进新会话的历史条数上限（root 前缀 + 子 Agent 前缀）。 */
    readonly maxHistoryItems: number;
    /**
     * 复制进新会话的源字节上限（root 前缀 + 子 Agent 前缀 + 子 Agent meta）。
     * 同时充当单个源文件的读取上限，以及子 Agent 转录的合计读取上限。
     */
    readonly maxSourceBytes: number;
}
export declare const DEFAULT_SESSION_FORK_LIMITS: Readonly<SessionForkLimits>;
/** 把宿主覆盖值收敛成完整预算；未给出的字段沿用默认值。 */
export declare function resolveSessionForkLimits(overrides?: Partial<SessionForkLimits> | null): SessionForkLimits;
//# sourceMappingURL=session-fork-limits.d.ts.map