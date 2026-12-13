/**
 * WorkflowRunnerImpl —— runner 顶层组合(facade over 4 个 SRP 类)。
 *
 * 单一职责:协调 SandboxBuilder + AbortRacer + Execution(orchestrator factory),把一次 run 跑完产出 record。
 * 不再放 sandbox 装配 / abort race / setTimeout 桥接细节,这些都在 runner/ 子目录里。
 *
 * 流程:
 *   factory.create(request) → execution
 *   sandboxBuilder.build(request, execution) → ctx + dispose
 *   try
 *     compiled.script.runInContext(ctx, { timeout: 30s })  // 同步片
 *     abortRacer.race(topLevelPromise)                    // 长跑
 *   catch
 *     转 record.status = 'aborted'/'failed'
 *   finally
 *     dispose sandbox(清 timer)
 *     emit run_finished
 */
import { Logger } from '../../../../telemetry/lib/common/index.js';
import { WorkflowOrchestratorFactory } from './workflow-orchestrator.js';
import type { WorkflowCompiler, WorkflowParser, WorkflowProgressEmitter, WorkflowRecordWriter, WorkflowRegistry, WorkflowRunner, WorkflowRunRecord, WorkflowRunRequest } from './workflow-protocol.js';
import { WorkflowRuntimePrelude } from './workflow-runtime-prelude.js';
export declare class WorkflowRunnerImpl implements WorkflowRunner {
    protected readonly logger: Logger;
    protected readonly factory: WorkflowOrchestratorFactory;
    protected readonly prelude: WorkflowRuntimePrelude;
    protected readonly emitter: WorkflowProgressEmitter;
    protected readonly recordWriter: WorkflowRecordWriter;
    protected readonly registry?: WorkflowRegistry;
    protected readonly parser?: WorkflowParser;
    protected readonly compiler?: WorkflowCompiler;
    /**
     * SandboxBuilder 没有可变状态,但每次 run 仍 new 一次以隔离潜在的副作用。
     * 这里把构造放进方法,DI 容器无需感知它。
     */
    private newSandboxBuilder;
    run(request: WorkflowRunRequest, opts?: import('./workflow-protocol.js').WorkflowRunOptions): Promise<WorkflowRunRecord>;
    /**
     * 把 execution 内积累的状态(phases / agents / logs / totalTokens)序列化进 record,
     * 让 wf_<runId>.json 主记录与 CC v2.1 字段对齐。仅在 finally 调用一次。
     */
    private fillFinalRecord;
    /**
     * 构造 CC 风格的双轨 timeline:phase 行 + agent 行交错。
     * agent state 从 record 字段反推:
     *   - cached=true → 'cached'
     *   - error 非空 → 'error'
     *   - endedAt 非空 → 'done'
     *   - 否则 'running'
     */
    private buildProgressTimeline;
    private sumToolCalls;
    private startRecord;
    private executeInSandbox;
    private runUserScriptSync;
    private toSandboxError;
    private toJsonSafe;
    /**
     * 构造一个 nested invoker。如果 registry/parser/compiler 不全 → 返回 undefined,
     * 父 sandbox 的 workflow() hook 会在调用时抛"未配置"错。
     */
    private makeNestedInvoker;
}
