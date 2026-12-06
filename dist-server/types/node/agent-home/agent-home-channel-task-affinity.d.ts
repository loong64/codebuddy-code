/**
 * 频道成员胜任度（纯函数，只读看板）：把验收结论回灌给分派。
 *
 * 看板上已经记着每条活的验收结论（reviewState / rejectionCount）和停滞标记，
 * 但这些只用来推进状态，下一次派活时 lead 看不到「谁的活常被打回」「谁手上压着几条」。
 * 这里把它们折成每人一份统计和一个可排序的分数，供 lead 参考与 lead 显式开启的转派使用；
 * 不改任何 claim / assignee 语义。
 *
 * 口径：
 * - 记功给实际执行人（executorId，缺省 ownerId）。
 * - accepted = 验收通过的条数；rejected = 被打回的累计次数（rejectionCount）。
 * - load = 手上未完成的活（已领取，或已指派但未领取）。
 * - 看板只保留最近 DONE_TASKS_RETAIN 条已完成任务，因此这是近期窗口，不是终身战绩。
 */
import type { AgentHomeChannelTask, AgentHomeChannelTaskBoard } from './agent-home-channel-tasks';
export interface ChannelAgentAffinity {
    agentId: string;
    accepted: number;
    rejected: number;
    stalled: number;
    load: number;
    /** Laplace 平滑的验收通过率，没有记录时为 0.5。 */
    acceptRate: number;
    score: number;
}
export declare function computeChannelAgentAffinity(board: AgentHomeChannelTaskBoard, agentIds?: readonly string[]): Map<string, ChannelAgentAffinity>;
/** 候选人按分数降序；同分按 agentId 升序，保证同一块看板排序稳定。 */
export declare function rankChannelAssignees(board: AgentHomeChannelTaskBoard, candidateIds: readonly string[]): ChannelAgentAffinity[];
/**
 * list 输出末尾的一行近期战绩，给 lead 派活 / 改派时参考。
 * 只列有过验收、打回、停滞或在手活的人；全空时返回空串（不加噪声）。
 */
export declare function formatChannelAffinityLine(board: AgentHomeChannelTaskBoard, nameOf?: (agentId: string) => string): string;
/**
 * 为一条卡住的活挑接手人：排除原 owner / 原指派人 / 额外排除名单，取分数最高者。
 * 没有可选的人时返回 undefined（调用方照旧把活放回待认领）。
 */
export declare function pickChannelReassignTarget(board: AgentHomeChannelTaskBoard, task: AgentHomeChannelTask, candidateIds: readonly string[], exclude?: readonly (string | undefined)[]): string | undefined;
