/**
 * WorkflowOrchestratorFactory —— 给 Runner 用的 Execution 工厂。
 *
 * 单一职责:把容器里的 spawner / emitter / cacheKey hasher / journal+budget factories
 * 注入到一个新的 WorkflowExecution。不持有 per-run 状态(per-run 状态在 Execution / Durability 实例)。
 *
 * 如果 journal/budget 缺失(e.g. 没人提供) → Durability 不构造,Execution 走"无持久化"路径
 * (与 Batch 1 行为一致)。
 */
import { PauseGate } from './runner/pause-gate.js';
import { NestedWorkflowInvoker, WorkflowExecution } from './workflow-execution.js';
import type { WorkflowBudgetFactory, WorkflowCacheKeyHasher, WorkflowJournalFactory, WorkflowProgressEmitter, WorkflowRunRequest, WorkflowSubagentSpawner } from './workflow-protocol.js';
export declare class WorkflowOrchestratorFactory {
    protected readonly spawner: WorkflowSubagentSpawner;
    protected readonly emitter: WorkflowProgressEmitter;
    protected readonly cacheKeyHasher?: WorkflowCacheKeyHasher;
    protected readonly journalFactory?: WorkflowJournalFactory;
    protected readonly budgetFactory?: WorkflowBudgetFactory;
    /**
     * 构造一个 Execution。可选:挂 Durability(B2)+ NestedInvoker(B3),失败时优雅降级。
     *
     * 异步:journal 创建涉及 mkdir / pre-create file。
     */
    create(request: WorkflowRunRequest, nestedInvoker?: NestedWorkflowInvoker, pauseGate?: PauseGate): Promise<WorkflowExecution>;
    private buildDurability;
}
