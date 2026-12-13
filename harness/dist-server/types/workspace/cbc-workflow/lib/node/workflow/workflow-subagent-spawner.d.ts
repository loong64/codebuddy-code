/**
 * WorkflowSubagentSpawnerImpl —— spawner 顶层组合(facade over decorator chain)。
 *
 * 单一职责:把若干 SRP 类组合成"一次 spawn 调用",并按下列顺序串行:
 *
 *   spec
 *     └─→ ThrottleRetry.run( attempt: ... )
 *            └─→ SchemaRetryLoop( spec', attempt# ): 用 RetryPolicy 决定是否重跑
 *                   └─→ ExecutionFactory.create(spec'')        // = AgentTaskAdapter
 *                          ├─ AbortBridge(spec.signal, exec)
 *                          ├─ StallWatchdog(exec, stallMs)
 *                          ↓
 *                          await exec.wait()
 *                          ↓
 *                          if spec.schema:  Validator.validate(text)
 *                                  → 校验失败 + RetryPolicy 允许 → 重新 ExecutionFactory.create(...)
 *                                  → 重试上限到了 → throw → ThrottleRetry 看是否限流
 *
 * 不负责:任何具体逻辑(都已抽到上述 SRP 类里)。
 */
import { Session } from '../../../../../vendor/cbc-core/node/index.js';
import { type ICwdService, type IWorktreeChangeDetector, type IWorktreeService } from '../../../../cbc-worktree/lib/node/index.js';
import { Logger } from '../../../../telemetry/lib/common/index.js';
import type { SubagentExecutionFactory, WorkflowSubagentResult, WorkflowSubagentSpawner, WorkflowSubagentSpec } from './workflow-protocol.js';
export declare class WorkflowSubagentSpawnerImpl implements WorkflowSubagentSpawner {
    protected readonly logger: Logger;
    protected readonly executionFactory: SubagentExecutionFactory;
    protected readonly worktreeService?: IWorktreeService;
    protected readonly worktreeChangeDetector?: IWorktreeChangeDetector;
    protected readonly cwdService?: ICwdService;
    /**
     * Schema 校验器与策略对象都没有可变状态(策略含一个常量),全 spawner 共用一个实例。
     *
     * 故意不放在 constructor 参数里 —— CellJS 的 `@Component` 会读取构造函数参数类型元数据
     * 并尝试从 DI 容器解析,即使有 default value 也救不了(`No matching bindings`)。
     * 测试想替换实现时直接 `(spawner as any).validator = …` 注入。
     */
    private validator;
    private retryPolicy;
    /** 由 Manager 在 run 起始时 inject 进来 */
    private mainSession;
    setMainSession(session: Session): void;
    spawn(spec: WorkflowSubagentSpec): Promise<WorkflowSubagentResult>;
    /**
     * Schema 重试层:最多 1 次重试,失败后 throw,让外层 ThrottleRetry 再判一次。
     * 失败时把"修正提示"追加到 prompt 末尾再调一次。
     */
    private runWithSchemaRetry;
    /**
     * 跑一次 raw execution,带 stall watchdog + abort bridge + 可选 worktree 隔离。
     */
    private runOnce;
    /**
     * 借 worktree(若 spec.isolation==='worktree' 且 worktree service 可用)。
     * 失败时返回 undefined,spawn 走 inherit cwd(降级)。
     */
    private acquireIsolation;
    /**
     * 把 fn() 放在 cwdService.runWithCwd 里跑(若可用)。否则直接调。
     */
    private runUnderCwd;
}
