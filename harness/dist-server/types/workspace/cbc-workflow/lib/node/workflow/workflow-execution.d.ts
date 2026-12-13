/**
 * WorkflowExecution —— 一次 workflow run 的运行时上下文。
 *
 * 单一职责:per-run 状态聚合(每次 run new 一个),并把 hooks 工厂化暴露给 sandbox。
 * 注意:
 * - 此类只装运行期可变状态;装配期 deps 由构造函数注入,不再变。
 * - hooks(agent/parallel/pipeline/phase/log)对外暴露在 hooks 字段,sandbox 直接绑到 globalThis。
 * - 所有 hook 实现都 await abort:
 *     - 已 abort:返回永不 resolve 的 Promise(脚本"冻住",由宿主丢弃)
 *     - 未 abort:正常路径
 */
import { WorkflowCallDurability } from './durability/workflow-call-durability.js';
import { PauseGate } from './runner/pause-gate.js';
import type { WorkflowAgentRecord, WorkflowIsolation, WorkflowProgressEmitter, WorkflowRunRequest, WorkflowSubagentSpawner } from './workflow-protocol.js';
/** 嵌套 workflow 调用器(B3)。Execution 不直接知道怎么解析子脚本,委托给这个 hook。 */
export type NestedWorkflowInvoker = (name: string, args: unknown, parent: WorkflowExecution) => Promise<unknown>;
interface WorkflowAgentCallOptions {
    agentType?: string;
    model?: string;
    schema?: Record<string, unknown>;
    isolation?: WorkflowIsolation;
    label?: string;
    stallMs?: number;
    maxTurns?: number;
}
interface WorkflowParallelOptions {
    /** 自定义并发上限(不超过全局 16 闸门) */
    concurrency?: number;
    /**
     * 默认 false:本批所有子任务都失败时,parallel() 抛 WorkflowParallelExhaustedError,
     * 让上层 phase / sandbox 立即结束,避免下游无意义工作 + 主 agent 永不收到完成通知。
     * 设为 true 时保留旧行为(返回 [null, null, ...]),业务自己判空兜底。
     */
    allowAllFailures?: boolean;
}
/**
 * pipeline/parallel 在 CC v2.1 风格下的 stage 函数:接收上一阶段产物,返回值可以是
 *  - 普通 Promise/值 —— 透传给下一阶段
 *  - 函数数组 —— 由 runtime 在本阶段就地展开成一次内部 parallel(同 CC 行为)
 *  - 任意值数组 —— 直接整体作为下一阶段的输入
 */
type StageFn = (input: unknown, idx: number) => unknown;
export interface WorkflowHooks {
    agent: (prompt: string, options?: WorkflowAgentCallOptions) => Promise<unknown>;
    /**
     * 两种用法(对齐 CC v2.1):
     *   1) `parallel(fns)` —— 函数数组并发,返回结果数组(原 codebuddy 形态,保持兼容)。
     *   2) `parallel(items, mapFn)` —— 数据数组,每项过 mapFn 包装成异步任务并发,等价于
     *      `parallel(items.map((it, i) => () => mapFn(it, i)))`。
     */
    parallel: (itemsOrData: ReadonlyArray<unknown>, mapFnOrOptions?: StageFn | WorkflowParallelOptions, options?: WorkflowParallelOptions) => Promise<unknown[]>;
    /**
     * 两种用法(对齐 CC v2.1):
     *   1) `pipeline(fns)` —— 串行跑一组函数,每个失败降级为 null(原形态)。
     *   2) `pipeline(items, stage1, stage2, ...)` —— items 进入 stage1,产物穿过后续每个 stage。
     *      在 stage 1 / stage N(非最后)中,数据数组每一项天然并发(局部 parallel);
     *      stage 函数返回 `() => Promise` 数组时,会被 runtime 当作 parallel 内联执行(对齐 CC)。
     */
    pipeline: (itemsOrData: ReadonlyArray<unknown>, ...stagesOrOptions: ReadonlyArray<StageFn | WorkflowParallelOptions>) => Promise<unknown[]>;
    /**
     * 两种用法(对齐 CC v2.1):
     *   1) `phase('Title')` —— 只切换当前 phase 名,后续 agent() 自动归到此 phase。
     *      执行流式控制由脚本本身负责(常见于 fan-out: pipeline/parallel 自驱)。
     *   2) `phase('Title', async () => { ... })` —— 经典 scope 用法:body 跑完后 phase 自动还原。
     */
    phase: (<T>(name: string, body: () => Promise<T>) => Promise<T>) & ((name: string) => void);
    log: (...messages: unknown[]) => void;
    /**
     * Nested workflow 调用。仅在父 sandbox 暴露,嵌套子 sandbox 不暴露(防套娃)。
     * 缺省实现抛"未配置 invoker"错;由 Runner 在装配时注入。
     */
    workflow: (name: string, args?: unknown) => Promise<unknown>;
}
export interface WorkflowExecutionDeps {
    spawner: WorkflowSubagentSpawner;
    emitter: WorkflowProgressEmitter;
    request: WorkflowRunRequest;
    /** B2:durability(cache key 链 + journal + budget)。可选,缺省走 no-op。 */
    durability?: WorkflowCallDurability;
    /** B3:嵌套 workflow 调用器。可选,缺省 hook 抛"未配置"错。 */
    nestedInvoker?: NestedWorkflowInvoker;
    /**
     * Per-run 暂停闸门(对齐 CC `pause/resume the run`)。可选,**Manager** 在 start() 创建并注入,
     * 缺省时 callAgent 不挂起(向后兼容现有调用方)。
     */
    pauseGate?: PauseGate;
}
/**
 * Per-run 状态机。一次 run 一个实例。
 */
export declare class WorkflowExecution {
    private readonly deps;
    readonly hooks: WorkflowHooks;
    /** 最近 phase 名(被 agent() 自动注入到 record) */
    private currentPhase;
    /** 已完成 + 在飞 agent 计数(撞 MAX_AGENTS_PER_RUN 抛错) */
    private agentTotal;
    private agentCompleted;
    private agentCachedCount;
    private phaseCount;
    /**
     * B6 — agent 记录(按发起顺序),用于 `/workflows` detail 视图。
     *
     * **OOM 防护**:
     *   1. 单条 record 已经在 `recordAgentSnapshot` 里被克隆并剥掉重型字段 `result`(只留 `resultPreview` ≤4KB);
     *   2. 数组本身有上限 `AGENT_LOG_CAP`,超过的自动从队首丢弃 —— 跑 100+ sub-agent 也不爆内存。
     */
    private readonly agentLog;
    /** agentLog 容量上限(运行长 workflow 时丢最早的;detail 视图基本只看尾部) */
    private static readonly AGENT_LOG_CAP;
    /** resultPreview 字符串上限(>4KB 截断 + 标记) */
    private static readonly RESULT_PREVIEW_MAX;
    /** B6 — phase 出现顺序 + 每 phase 统计 */
    private readonly phasesByName;
    /** B6 — 累计 token */
    private totalTokens;
    /**
     * Batch 3 — 在飞 sub-agent 的 abort controller(按 cache key 索引)。
     *
     * 用途:`abortAgent(key)` / `restartAgent(key)` 通过 Manager 走到 Execution,
     * 调用 controller.abort('user-skip' | 'user-restart') 让对应 spawn 立刻收到 abort 信号。
     *
     * 每个 controller 是 run-level abortSignal 的 child:任一一方 abort 都会传播。
     * 这样既不破坏现有"整 run abort"流(callAgent 内部 try/catch 走 markFailedAndEmit),
     * 又能精确中止单个 agent 而不影响 run 其他 in-flight。
     *
     * 生命周期:beforeSpawn 时 set,markFinished/markFailedAndEmit 之后不显式 delete
     * (controller 已经 dispose,留着 abort 也是 no-op)。每条 run 实例化一个 Execution,
     * 这个 Map 跟 run 同生命周期,没有跨 run 泄漏风险。
     */
    private readonly inflightAgents;
    private readonly semaphore;
    private readonly logBuffer;
    constructor(deps: WorkflowExecutionDeps);
    private callNestedWorkflow;
    get totalAgentsSpawned(): number;
    get totalAgentsFinished(): number;
    get totalAgentsCached(): number;
    /**
     * 在飞 agent 数 = 已申请闸门 - 已结束(cached 算结束)。
     * 永远 ≥ 0;run 全部跑完时 = 0。
     */
    get totalAgentsInFlight(): number;
    get totalPhases(): number;
    get totalTokensSpent(): number;
    get logs(): ReadonlyArray<string>;
    /** 父 workflow 给 nested runner 用:看 runRequest(只读) */
    get runRequest(): WorkflowRunRequest;
    /** B6 — 给 Manager.getRunDetail() 用,只读快照 */
    snapshotAgents(): ReadonlyArray<WorkflowAgentRecord>;
    snapshotPhases(): ReadonlyArray<{
        name: string;
        startedAt: number;
        endedAt?: number;
        agentCount: number;
        tokens: number;
        status: 'running' | 'completed';
    }>;
    recordRunStarted(name: string, contentHash: string): void;
    recordRunFinished(status: 'completed' | 'failed' | 'aborted', output?: unknown, error?: string): void;
    /**
     * Batch 3 — 透传给 durability 的 markAgentInvalidated。durability 可能不存在
     * (无 journal 配置的 run 走 no-op),此时 silent return —— UI 不应崩溃,但用户也
     * 看不到"重跑"效果。注:abortAgent 单独工作,即使 durability 缺也能 abort。
     */
    markAgentInvalidated(key: string, reason: string): void;
    flushDurability(): Promise<void>;
    /**
     * OOM 防护 —— 由 WorkflowManager.finalizeRun 在克隆 detail 后调用。
     *
     * 背景:run 终态后 execution 实例可能仍被 emitter 监听器闭包、in-flight Promise 链或
     * Manager 局部变量短暂引用,GC 回收时机不可控。在 4GB heap + 多次 deep-research 场景
     * 下,单实例驻留的 agentLog(≤200 条 × 4KB preview) + phasesByName + logBuffer
     * 累积可达数十 MB → 多个 run 叠加时逼近 heap 上限触发 GC thrashing。
     *
     * 该方法把可变集合主动清空,把 deps 切到一个空 stub,即便 execution 对象本身
     * 暂时无法回收,大头数据也已在第一时间释放,阻断累积。
     *
     * 调用前提:`detail = manager.buildDetailFromExecution(execution)` 已克隆完毕,
     * 后续 /workflows detail 视图读 `recent[].detail`,不再走 execution 实例。
     */
    dispose(): void;
    private callAgent;
    /**
     * Batch 3:供 Manager.abortAgent / restartAgent 调用,精确中止单个 in-flight sub-agent。
     *
     * 返回值:
     *  - true:找到了对应 controller 并发起 abort
     *  - false:没找到(agent 已结束 / key 错 / cache 命中走 handleCacheHit 没注册)
     *
     * 注意:reason 透传到 spawner 的 ThrottleRetry 异常路径。'user-restart' / 'user-skip' 这类
     * 字符串会出现在 record.error 里,UI 层据此判断"被用户主动中止"。
     */
    abortAgent(key: string, reason: string): boolean;
    private buildSpec;
    private makeStartedRecord;
    /**
     * Prompt 截到 ≤4KB,与 resultPreview 同口径。
     *
     * **OOM 防护 · 父串不钉**:agentLog 长期驻留 ≤200 条 record(每 run),
     * 若这里直接 `prompt.slice(0, max)` 返回,V8 会让该 substring 共享原 `prompt`
     * 的 backing buffer —— 主 chat 一段 100KB 的用户输入,只要有一条 record
     * 引用 4KB slice,整段 100KB 都无法被 GC。改走 `truncateAndCopyString`
     * 强制 detach 到独立 buffer,length/marker 语义保持不变。
     */
    static previewPrompt(prompt: string): string;
    private handleCacheHit;
    private markFailedAndEmit;
    /**
     * B6:把一条 agent record 收纳到内存索引(给 Manager.getRunDetail 用)。
     * 调用时机:cache hit / live-success(markFinished)/ live-failure(markFailedAndEmit)。
     *
     * **OOM 防护**:
     *   1. 克隆 record 并剥掉重型 `result` 字段(几十 KB JSON × N 个 agent → 数百 MB)
     *   2. 队列上限 `AGENT_LOG_CAP`,超过从队首丢弃
     *
     * 注:emitter / journal / cache 走的是原始 `record`,我们不在那条路径上动手。
     */
    private recordAgentSnapshot;
    private callParallel;
    private callPipeline;
    /**
     * `phase('Title')`(无 body)是 CC v2.1 的常见用法 —— 把当前 phase 名切换为 Title,
     * 后续的 agent()/parallel()/pipeline() 自动归到这个 phase 下,直到下一次 phase() 调用。
     *
     * `phase('Title', async () => { ... })` 是 scope 用法 —— body 跑完后 phase 还原为之前的值。
     *
     * 两种用法用同一个内部状态机:
     * - 都把当前 phase 名设为 Title、计数 +1、emit started、初始化 phasesByName 项。
     * - 有 body:await body();完成后还原 phase + emit finished。
     * - 无 body:不还原,emit `phase_finished` 也推迟到下一次 phase() 调用 / run 结束。
     */
    private callPhase;
    private callLog;
    private runWithErrorAsNull;
    private guardAbortOrFreeze;
    private guardCap;
    private assertItems;
    private markFinished;
    private unpackResult;
    abort(reason: string): void;
    /**
     * 从任意 result 生成 ≤4KB 的字符串预览(给 UI / completion dispatcher 用)。
     * - string:原样,但截到上限
     * - 对象/数组:`JSON.stringify(_, null, 2)` **带缩进** —— UI Outcome section 折行显示更友好,
     *   不至于像一坨 `{"results":[{"url":"...","title":"..."}` 横向铺满终端
     * - 失败回落到 `String()`
     * - undefined / null → undefined(让 record.resultPreview 自然缺省)
     *
     * **OOM 防护 · 父串不钉**:同 previewPrompt —— agentLog 长期驻留,slice
     * 会共享原始文本 backing buffer,导致原本可回收的大 result 被 record 钉住。
     * 走 `truncateAndCopyString` 物化有界父串(短值同样 copy),
     * length/marker 语义保持不变。
     */
    static previewOf(result: unknown): string | undefined;
}
export {};
