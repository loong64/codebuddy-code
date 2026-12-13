/**
 * WorkflowCallDurability —— 把"一次 agent() 调用的持久化语义"打包成一个可注入对象。
 *
 * 单一职责:在 Execution 的 callAgent() 中,围绕"spawn 调用"做以下事情:
 *   1. nextKey:链式推进 cache key
 *   2. tryServeFromCache:如果 resume 命中 → 直接 return,不走 spawner
 *   3. recordStarted:落 agent_started 到 journal
 *   4. budget.reserve(spec.maxTurns 估算):预算守卫
 *   5. spawn 真跑(由 caller 提供 attempt fn)
 *   6. budget.deduct(result.tokens):真实落账
 *   7. recordFinished:落 agent_finished
 *
 * Execution 不直接耦合 cacheKey/journal/budget,而是注入这一层 facade,降低 callAgent 的复杂度。
 *
 * 不负责:
 * - emit progress(那是 Execution 的事;之所以放 Execution 是因为它聚合了"派生 record"的语义)
 * - 实际并发闸 / abort guard(也在 Execution)
 */
import { WorkflowAgentRecord, WorkflowBudget, WorkflowCacheKeyHasher, WorkflowJournal, WorkflowJournalSnapshot, WorkflowSubagentResult, WorkflowSubagentSpec } from '../workflow-protocol.js';
/** 一次 agent() spawn 的实际跑法,由 Execution 提供(包含并发闸释放等) */
export type SpawnAttempt = (spec: WorkflowSubagentSpec) => Promise<WorkflowSubagentResult>;
/** spawn 之前 cache 命中的快捷返回值 */
export interface CachedAgentResult {
    /** 提取出来给脚本看的"业务结果"(text 或 structured) */
    value: unknown;
    /** 完整的 finished 记录,用于 emit progress */
    finishedRecord: Pick<WorkflowAgentRecord, 'endedAt' | 'tokens' | 'sessionId' | 'result'>;
    /** 命中后用于推进链的 key */
    key: string;
}
export declare class WorkflowCallDurability {
    private readonly hasher;
    private readonly budget;
    private readonly journal;
    private readonly resumeSnapshot?;
    /** 上一条 agent 的 cache key。第一条用 ''。 */
    private prevKey;
    constructor(hasher: WorkflowCacheKeyHasher, budget: WorkflowBudget, journal: WorkflowJournal, resumeSnapshot?: WorkflowJournalSnapshot | undefined);
    /**
     * 在并发闸进入后、真正 spawn 前调一次。
     * 完成下面三件事:推进 cache key、若命中 resume → 立刻返回 cached;否则做 budget 校验 + 写 started。
     */
    beforeSpawn(spec: WorkflowSubagentSpec, label?: string, phase?: string): {
        key: string;
        prevKey: string;
        cached?: CachedAgentResult;
    };
    /** spawn 成功后调:budget 计费 + journal 落 finished。 */
    afterSpawnSuccess(key: string, result: WorkflowSubagentResult): void;
    /** spawn 失败后调:journal 落带 error 的 finished;budget 不动(失败不计费)。 */
    afterSpawnFailure(key: string, err: unknown): void;
    /**
     * Batch 3 — 标记某条 agent 的 cache 失效。下次 resume 该 run 时,journal load 会过滤
     * 掉被 invalidated 的 key,使 beforeSpawn 不再命中 cache → 该 agent 真重跑。
     *
     * 仅追加一条 journal entry,**不修改** results/started 索引(那是 load 时用的);
     * 不抛错(journal.record 内部 swallow IO 错)。
     */
    markAgentInvalidated(key: string, reason: string): void;
    /** Execution 在 run 起止时调,转交 run 级别 entry 给 journal。 */
    recordRunStarted(name: string, contentHash: string): void;
    recordRunFinished(status: 'completed' | 'failed' | 'aborted', output?: unknown, error?: string): void;
    /** 等所有 journal 写入落盘。Run 结束时 runner 会调一次。 */
    close(): Promise<void>;
}
