/**
 * Dynamic Workflow protocol (Claude Code v2.1.161+ aligned).
 *
 * 设计原则:
 * - 协议先行:此文件只放 interface + DI Symbol + 数据 DTO,不放任何实现。
 * - 上层只依赖 interface,实现替换不动调用方。
 * - 依赖方向严格单向:Tool → Manager → {Resolver, Parser, Compiler, Runner}
 *                  → Orchestrator → {Spawner, Concurrency, Progress, Journal, Budget}
 *
 * 依赖图(从外到内):
 *   WorkflowTool
 *     └─ WorkflowManager (聚合根)
 *           ├─ WorkflowSourceResolver
 *           ├─ WorkflowParser
 *           ├─ WorkflowCompiler
 *           └─ WorkflowRunner
 *                 └─ WorkflowOrchestratorFactory
 *                       ├─ WorkflowSubagentSpawner
 *                       ├─ WorkflowProgressEmitter
 *                       ├─ ConcurrencyGate (内部值类型)
 *                       ├─ WorkflowJournal (Batch 2)
 *                       └─ WorkflowBudget   (Batch 2)
 */
import type * as vm from 'vm';
export declare const WorkflowManager: unique symbol;
export declare const WorkflowSourceResolver: unique symbol;
export declare const WorkflowParser: unique symbol;
export declare const WorkflowCompiler: unique symbol;
export declare const WorkflowRunner: unique symbol;
export declare const WorkflowSubagentSpawner: unique symbol;
export declare const WorkflowProgressEmitter: unique symbol;
export declare const WorkflowRegistry: unique symbol;
export declare const WorkflowJournalFactory: unique symbol;
export declare const WorkflowCacheKeyHasher: unique symbol;
export declare const WorkflowBudgetFactory: unique symbol;
export declare const WorkflowRecordWriter: unique symbol;
/**
 * Tool 入口接受的输入。三选一互斥(优先级 inline > scriptPath > name)。
 */
export interface WorkflowToolInput {
    /** Inline JS source (最高优先级,主 agent 直接写入) */
    script?: string;
    /** Saved workflow name(查 registry) */
    name?: string;
    /** Absolute or workspace-relative .js path */
    scriptPath?: string;
    /**
     * Args injected as the global `args` value inside the sandbox.
     *
     * **必须是字符串**(对齐 CC v2.1 + 防止 LLM 习惯性传 `{question: '...'}` 对象):
     * - saved workflow 普遍要求 args = 用户问题原文
     * - 如需结构化数据,传 stringified JSON,脚本内自己 `JSON.parse(args)`
     */
    args?: string;
    /** Resume from a previous run id(Batch 2 启用) */
    resumeFromRunId?: string;
}
/**
 * Source 解析后的规范化形态。
 */
export interface WorkflowSource {
    /** Raw script text */
    text: string;
    /** Logical name (saved → registry id;inline → 'inline-<hash6>') */
    name: string;
    /** Origin descriptor for journaling/audit */
    provenance: WorkflowSourceProvenance;
}
export interface WorkflowSourceProvenance {
    kind: 'inline' | 'saved' | 'path' | 'builtin';
    location?: string;
    contentHash: string;
    sizeBytes: number;
}
export interface WorkflowSourceResolver {
    resolve(input: WorkflowToolInput): Promise<WorkflowSource>;
}
/**
 * Parser 提取出的脚本元信息(必须是 AST 字面量,详见 parser 实现)。
 * 字段命名严格对齐深度文档 §"meta 协议"。
 */
export interface WorkflowMeta {
    /** 工作流标识名(对齐 CC v2.1 截图,显示在补全 + /workflows 列表里) */
    name?: string;
    label?: string;
    description?: string;
    /** 何时该用此工作流(对齐 CC),用作斜杠命令的副描述 */
    whenToUse?: string;
    /** 阶段元信息(对齐 CC),驱动 /workflows detail 视图的 phase 列 */
    phases?: ReadonlyArray<{
        title: string;
        detail?: string;
        model?: string;
    }>;
    requiredTools?: string[];
    /** 默认子 agent 模型 */
    defaultModel?: string;
    /** 默认 subagent_type */
    defaultAgentType?: string;
    /** 期望的 args schema(JSON Schema 子集) */
    argsSchema?: Record<string, unknown>;
    /** 顶层 budget 上限(token 数);未设则共享池为 null */
    budget?: number;
    /** 隔离策略默认值(供 agent() 缺省) */
    defaultIsolation?: WorkflowIsolation;
}
export type WorkflowIsolation = 'inherit' | 'worktree' | 'remote';
/**
 * Parser 输出(AST + meta)。
 */
export interface WorkflowParseResult {
    /** 原文 */
    sourceText: string;
    /** Acorn Program node(any 是为了避免把 acorn 的内部类型暴露上层) */
    ast: unknown;
    /** 字面量化后的 meta(若脚本未声明则为空对象) */
    meta: WorkflowMeta;
    /** 脚本里实际声明 meta 的 AST 节点位置(用于错误定位);不存在 → undefined */
    metaLoc?: {
        start: number;
        end: number;
    };
}
export interface WorkflowParser {
    parse(source: WorkflowSource): WorkflowParseResult;
}
/**
 * Compiler 输出。脚本文本编译成 vm.Script,可被 runner 反复 runInContext。
 */
export interface WorkflowCompileResult {
    script: vm.Script;
    /** 静态扫描发现的违禁标记(都是确定性破坏者) */
    violations: WorkflowDeterminismViolation[];
}
export interface WorkflowDeterminismViolation {
    pattern: 'Date.now' | 'Math.random' | 'new Date()';
    /** Source offset */
    offset: number;
    /** 1-based line/column for error messages */
    line: number;
    column: number;
}
export interface WorkflowCompiler {
    compile(parsed: WorkflowParseResult): WorkflowCompileResult;
}
/**
 * 单次运行的输入。WorkflowManager 把 ToolInput 提升为 RunRequest 后下发给 Runner。
 */
export interface WorkflowRunRequest {
    runId: string;
    source: WorkflowSource;
    parsed: WorkflowParseResult;
    compiled: WorkflowCompileResult;
    args: unknown;
    /** 顶层 abort,Tool/UI 用它取消整个 workflow */
    abortController: AbortController;
    /** 父会话(传给子 agent 用于 telemetry/继承设置) */
    parentSessionId: string | undefined;
    /** Resume 入口(Batch 2 实现) */
    resumeFromRunId?: string;
}
/**
 * 一次运行的结果记录(写入 journal)。
 *
 * P0 对齐 CC v2.1.x:补充 wf_<runId>.json 主记录所需的字段(全部可选,
 * 向后兼容现有调用方)。Runner 在 finalize 时把 execution 内的 phases / agents /
 * logs / tokens 序列化进 record,由 WorkflowRecordWriter 原子落盘。
 */
export interface WorkflowRunRecord {
    runId: string;
    name: string;
    contentHash: string;
    startedAt: number;
    endedAt?: number;
    status: 'running' | 'completed' | 'failed' | 'aborted';
    /** 顶层 return value(JSON-safe) */
    output?: unknown;
    /** 顶层错误信息(若 status=failed) */
    error?: string;
    phaseCount: number;
    /** 已申请并发槽的 agent 总数(包含正在跑、已结束、cached);上限 MAX_AGENTS_PER_RUN */
    agentCount: number;
    /** 命中 resume cache 的 agent 数(算入 agentCount) */
    cachedAgentCount: number;
    /** 当前在飞 agent 数 = agentCount - 已结束;run 全部跑完时 = 0 */
    agentInFlightCount?: number;
    /** 累计 token(子 agent prompt+completion 求和)。0 = 未统计 / 还没出结果。 */
    tokens?: number;
    /** 触发该 run 的 sessionId(给 UI"this session"过滤用) */
    sessionId?: string;
    /** 一句话描述(取自 meta.description / args.question / 首个 agent prompt 截断) */
    description?: string;
    /** == name 的别名,与 CC 字段命名对齐(用于序列化) */
    workflowName?: string;
    /** 脚本快照绝对路径,指向 workflows/scripts/<workflowName>-wf_<sourceRunId>.js */
    scriptPath?: string;
    /** 脚本源码冗余存一份(防外部改动后 replay 错乱);超大脚本可在写入时按需 truncate */
    script?: string;
    /** 用户传入的参数(JSON-safe) */
    args?: unknown;
    /** 默认子 agent 模型(取自 meta.defaultModel) */
    defaultModel?: string;
    /** meta.phases 的快照(运行期不变);未声明 phases 则为空数组 */
    phases?: ReadonlyArray<{
        title: string;
        detail?: string;
    }>;
    /** 顶层 log()/console.log 累积(短文本);截断由 Execution 控制 */
    logs?: ReadonlyArray<string>;
    /** 双轨进度时间线:phase 与 agent 交错 */
    workflowProgress?: ReadonlyArray<WorkflowProgressTimelineEntry>;
    /** 整次 run 的耗时(ms);终态时由 Runner 计算 */
    durationMs?: number;
    /** 总 token 数(等价于 tokens,与 CC 字段命名对齐) */
    totalTokens?: number;
    /** 子 agent 工具调用累计 */
    totalToolCalls?: number;
    /** 顶层结果(== output,但若 status≠completed 时形如 { error: string }) */
    result?: unknown;
    /** 记录写盘时间戳(用于排序展示) */
    timestamp?: string;
    /**
     * run 是否处于 pause 态。pause 仅挡新 agent 的 spawn,在飞 agent 不中断、跑完进 cache。
     * 终态 run(completed/failed/aborted)读到此字段无意义;UI 仅在 status='running' 时
     * 据此切换 hint bar 文案 `p pause` ↔ `p resume`。
     */
    paused?: boolean;
}
/**
 * wf_<runId>.json 里 workflowProgress 的双轨条目:
 *   - workflow_phase:phase 进入时
 *   - workflow_agent:每个 sub-agent 一条(state 反映终态)
 *
 * 与 CC v2.1 progress 字段命名一致;label/promptPreview 等用于事后审查。
 */
export type WorkflowProgressTimelineEntry = {
    type: 'workflow_phase';
    index: number;
    title: string;
} | {
    type: 'workflow_agent';
    index: number;
    phaseIndex?: number;
    phaseTitle?: string;
    label?: string;
    agentId: string;
    model?: string;
    state: 'queued' | 'running' | 'start' | 'done' | 'error' | 'cached';
    startedAt: number;
    endedAt?: number;
    attempt?: number;
    promptPreview?: string;
    tokens?: number;
    toolCalls?: number;
    durationMs?: number;
    error?: string;
};
/**
 * wf_<runId>.json 的原子写入器。
 *
 * 不变量:
 * - tmp + rename 原子替换,避免半写状态被读到
 * - mkdir -p 父目录(0700),文件 0600
 * - 失败仅 logger.warn,不抛错(IO 抖动不应炸 workflow)
 */
export interface WorkflowRecordWriter {
    /**
     * 把 record 序列化写入 wf_<runId>.json。多次调用安全(每次都覆盖上次的内容)。
     */
    write(sessionId: string, record: WorkflowRunRecord): Promise<void>;
}
/**
 * 一次 agent() 调用的记录(写入 journal,B2 用于 resume 比对)。
 */
export interface WorkflowAgentRecord {
    runId: string;
    /** 链式 cache key,v2:sha256(prevKey + serialize(spec)) */
    key: string;
    /** 上一条 key,空字符串表示链头 */
    prevKey: string;
    label?: string;
    phase?: string;
    agentType?: string;
    model?: string;
    isolation?: WorkflowIsolation;
    /**
     * 子 agent 最终输出(text 或 schema 校验后的对象)。
     *
     * 仅在 journal 写入与 cache 命中比对(B2 resume)时使用 —— 体积可大(可能几十 KB JSON)。
     * **UI 层不要直接读 `result`**:看 `resultPreview` 即可。`agentLog` 在内存里持有的 record
     * 已经把这个字段擦掉,防 OOM(53 个 sub-agent × 几十 KB JSON = 数百 MB)。
     */
    result?: unknown;
    /**
     * UI 友好的输出预览,文本形式 ≤ 4KB。在 markFinished / handleCacheHit 时由 Execution 生成。
     * 与 `result` 的区别:
     *   - `result` 用于持久化 / cache 比对(可被 GC 回收;agentLog 中已剥离)
     *   - `resultPreview` 永久驻留 record,供 detail 视图渲染、completion dispatcher 截取等
     */
    resultPreview?: string;
    /** 失败/限流的错误描述 */
    error?: string;
    startedAt: number;
    endedAt?: number;
    /** 用了多少 token(填充顺序:prompt+completion 总和) */
    tokens?: number;
    /** 是否命中缓存(true=resume cache hit;false=live run) */
    cached: boolean;
    /** 子 agent session id,便于在 UI 钻进去看 */
    sessionId?: string;
    /** 子 agent 实际跑过的 tool 调用条数(取自 AgentTask.toolCallHistory.length) */
    toolCallCount?: number;
    /** 实际使用的模型 id(从 AgentTask.model 推断,缺省同 model 字段) */
    resolvedModel?: string;
    /**
     * UI 友好的 prompt 预览,**已截断到 ≤4KB**。供 AGENT 详情面板渲染 "Prompt · N lines" 区域。
     * 与 `WorkflowProgressTimelineEntry.promptPreview` 同源,这里冗余一份避免详情视图为了 prompt
     * 还要回查 timeline。截断策略与 timeline 保持一致(见 workflow-execution 的 markStarted)。
     */
    promptPreview?: string;
    /**
     * `promptPreview` 的总行数(以 `\n` 分割)。UI 端显示 "Prompt · 299 lines · ⏎ expand"
     * 用,避免每次渲染都 split 一遍。**注意**:这是 preview 的行数,不是原始 prompt 的行数;
     * 原始 prompt 可能更长但 preview 已截断。截断点正好在某行中间时,该行算半行也算 1 行。
     */
    promptLineCount?: number;
    /**
     * 该 agent 最近 3 条 tool call 摘要,**按发生时间从旧到新**排列。每次新工具调用时由
     * Execution 端追加并保留尾部 3 条。供 AGENT 详情面板 "Activity · last 3 of N tool calls" 渲染。
     *
     * 字段语义:
     * - `tool`:工具名(如 "WebSearch" / "StructuredOutput")
     * - `argsPreview`:参数文本预览,**已截断到 ≤80 字符**。**空字符串表示该工具无参数**(如
     *   StructuredOutput),UI 端遇到空串时**不画括号**(对齐 CC 截图最后一行 "StructuredOutput"
     *   不带括号的渲染)
     * - `at`:工具调用开始时间戳(ms)
     */
    lastToolCalls?: ReadonlyArray<{
        tool: string;
        argsPreview: string;
        at: number;
    }>;
    /**
     * 上次 tool call 的时间戳(ms)。仅在 agent 仍 running 时有意义;UI 用 `Date.now() - idleSinceMs`
     * 算 "idle 59s" 显示。**没有任何 tool call 时**(刚 spawn 还没调过工具)等于 `startedAt`。
     */
    idleSinceMs?: number;
}
export interface WorkflowRunOptions {
    /**
     * Execution 创建后 / sandbox 起跑前回调一次。
     * Manager 用它把 execution 引用塞回 active run,以便:
     *   - listActive() 实时反映进度(syncProgress 调 execution.totalAgentsSpawned 等)
     *   - getRunDetail() 拿 phases / agents
     * 注意:类型故意用 unknown 防止 protocol 反向依赖 WorkflowExecution 类(那是实现细节)。
     */
    onExecutionReady?: (execution: unknown) => void;
    /**
     * Manager 持有的 active record 引用。Runner 内部不再新建 record,直接在这上面更新,
     * 让 Manager 异步回填的 scriptPath / description 在 Runner 写主记录时立即可读。
     * 不传则 Runner fallback 自己 new 一个。
     */
    initialRecord?: WorkflowRunRecord;
    /**
     * Per-run 暂停闸门(对齐 CC `pause/resume the run`)。Manager 在 start() 创建后传入,
     * Runner 把它注入 Execution.deps 让 callAgent 能挂起 / 恢复。
     * 类型用 unknown 是为了防 protocol 反向依赖 PauseGate 实现类(实现细节)。
     * Runner 内部 cast 回 PauseGate。
     */
    pauseGate?: unknown;
}
export interface WorkflowRunner {
    run(req: WorkflowRunRequest, opts?: WorkflowRunOptions): Promise<WorkflowRunRecord>;
}
/**
 * 写入 journal 的事件类型。journal 是一份纯追加的 jsonl,文件名固定 `journal.jsonl`。
 *
 * 设计原则:
 * - 每条记录自包含(包含 runId/key/prevKey),不依赖文件顺序还原状态。
 * - 失败/abort 也要落一条 finished,保证 resume 可识别"上次跑到哪"。
 */
export type WorkflowJournalEntry = {
    type: 'run_started';
    runId: string;
    name: string;
    contentHash: string;
    startedAt: number;
} | {
    type: 'run_finished';
    runId: string;
    status: 'completed' | 'failed' | 'aborted';
    endedAt: number;
    output?: unknown;
    error?: string;
} | {
    type: 'agent_started';
    runId: string;
    key: string;
    prevKey: string;
    label?: string;
    phase?: string;
    startedAt: number;
} | {
    type: 'agent_finished';
    runId: string;
    key: string;
    result?: unknown;
    error?: string;
    tokens?: number;
    sessionId?: string;
    endedAt: number;
}
/**
 * 用户主动 restart 该 agent 时落一条,标记此 cache key 在下次 resume 时**不**视为命中。
 * journal load 路径据此从 results Map 里删除该 key,实现"重跑该 agent"的效果。
 * `reason` 当前固定 'user-restart',预留给后续(如 schema 校验失败 auto-invalidate)。
 */
 | {
    type: 'agent_invalidated';
    runId: string;
    key: string;
    reason: string;
    at: number;
};
/**
 * 单次 run 的 journal 写入器。一次 run 一个实例,写到 `<runDir>/journal.jsonl`。
 *
 * 失败语义:
 * - record() 永不抛错(防止 IO 抖动炸 workflow);失败时只记日志。
 * - close() 等所有写入 flush 完成。
 */
export interface WorkflowJournal {
    /** journal 文件绝对路径 */
    readonly journalPath: string;
    /** 当前 run id */
    readonly runId: string;
    /** 追加一条记录(异步,但不抛错) */
    record(entry: WorkflowJournalEntry): void;
    /** 等待所有挂起的写入落盘 */
    close(): Promise<void>;
}
/**
 * Resume 时读 journal 用的"重放索引"。
 *
 * - results: agent key → finished record(命中即缓存命中)
 * - started: agent key → started 时刻(用于诊断"上次跑到一半就 crash"的 agent)
 */
export interface WorkflowJournalSnapshot {
    runId: string;
    started: Map<string, Extract<WorkflowJournalEntry, {
        type: 'agent_started';
    }>>;
    results: Map<string, Extract<WorkflowJournalEntry, {
        type: 'agent_finished';
    }>>;
}
export interface WorkflowJournalFactory {
    /**
     * 为新 run 创建写入器(同时 mkdir -p journalDir)。
     * sessionId 决定物理路径 `<root>/<sessionId>/<runId>/journal.jsonl`。
     */
    create(sessionId: string, runId: string): Promise<WorkflowJournal>;
    /**
     * 读旧 run 的 journal,产出 snapshot;不存在 → undefined。
     * 优先在 per-session 路径找,没有则回退到 legacy 扁平路径(向后兼容)。
     */
    load(sessionId: string, runId: string): Promise<WorkflowJournalSnapshot | undefined>;
}
/**
 * 链式 cache key 工具。
 *
 * 规则(对齐深度文档):
 * - prefix 'v2:'
 * - hash = sha256(prevKey || serialize(spec)).hex
 * - serialize:稳定 JSON,白名单 [agentType, model, isolation, schema, prompt]
 *   (label / phase / stallMs 不算,改这些不破坏 cache)
 *
 * 为什么是接口:测试用 fake 可以注入固定 key,简化 Execution 测试。
 */
export interface WorkflowCacheKeyHasher {
    /** 第一条 agent 用空字符串作为 prevKey */
    next(prevKey: string, spec: WorkflowSubagentSpec): string;
}
/**
 * Budget 共享池(per run)。
 *
 * 行为:
 * - total 未设(undefined / null) → remaining()=Infinity,deduct 是 no-op
 * - total 设了 → 每次 spawn 后减去 result.tokens;deduct 时若 spent > total,后续 reserve() 抛 BudgetExceeded
 *
 * 为什么用接口:测试可以塞固定 budget,生产用真实计数器。
 */
export interface WorkflowBudget {
    readonly total: number | undefined;
    spent(): number;
    remaining(): number;
    /** 在 spawn 前预占;若已超 total 抛 BudgetExceeded */
    reserve(estimatedTokens: number): void;
    /** 真实消耗到账,在 result 回来后调一次 */
    deduct(actualTokens: number): void;
}
export interface WorkflowBudgetFactory {
    create(total: number | undefined): WorkflowBudget;
}
export interface WorkflowSubagentSpec {
    /** 用户传入的 prompt(必填) */
    prompt: string;
    /** 子 agent 类型;不填则使用 meta.defaultAgentType 或 'workflow-subagent' */
    agentType?: string;
    /** 模型偏好 */
    model?: 'default' | 'lite' | 'reasoning' | string;
    /** Schema 强制(StructuredOutput) */
    schema?: Record<string, unknown>;
    /** 隔离策略(B3 启用 worktree) */
    isolation?: WorkflowIsolation;
    /** 显示用 label(进 UI/journal) */
    label?: string;
    /** 阶段名(由 phase() hook 自动注入) */
    phase?: string;
    /** Stall 检测毫秒数(默认 180000) */
    stallMs?: number;
    /** 最大轮次(透传 max_turns) */
    maxTurns?: number;
    /** 父 abort signal,workflow 取消时一并停子 agent */
    abortSignal: AbortSignal;
    /** 父 run id;B3 worktree 隔离命名用,选填(默认 'unknown')。 */
    runId?: string;
}
export interface WorkflowSubagentResult {
    /** 子 agent 最终文本输出 */
    text: string;
    /** 若有 schema,校验后的结构化对象 */
    structured?: unknown;
    /** 最近 3 条 tool call 摘要,UI 详情视图用 */
    lastToolCalls?: ReadonlyArray<{
        tool: string;
        argsPreview: string;
        at: number;
    }>;
    /** 子 agent session id */
    sessionId: string;
    /** 实际消耗 token 数(prompt + completion) */
    tokens: number;
    /** 子 agent 停止原因 */
    stopReason: string | null;
    /** 持续毫秒数 */
    durationMs: number;
    /** 子 agent 实际跑过的 tool 调用条数(取自 AgentTask.toolCallHistory.length) */
    toolCallCount?: number;
    /** 触发了 schema 重试(供观测) */
    schemaRetried?: boolean;
    /** 触发了 throttle 重试(供观测) */
    throttleRetried?: boolean;
}
export interface WorkflowSubagentSpawner {
    spawn(spec: WorkflowSubagentSpec): Promise<WorkflowSubagentResult>;
}
/**
 * 子 agent 任务一次"raw"执行(不含 stall/throttle/schema 装饰)。
 *
 * AgentTaskAdapter / AbortBridge / StallWatchdog / ThrottleRetry / SchemaValidator
 * 都消费这个抽象 —— 上层组合是 decorator 链。
 */
export interface SubagentExecution {
    /**
     * 等待结果。abortSignal 触发时应当尽快(可能仍 settle 一次,由 watchdog 决定)。
     */
    wait(): Promise<WorkflowSubagentResult>;
    /**
     * 主动中止(由 watchdog 调用)。reason 透传到错误信息。
     */
    abort(reason: string): void;
    /**
     * 用于 stall 检测的"最后活跃时间"。watchdog 周期性读取。
     */
    readonly lastActivityAt: number;
}
/**
 * Adapter 负责把 spec → 一次具体的 SubagentExecution(对应 AgentTask 实例)。
 *
 * 抽象出来便于:
 * - 测试用 fake adapter
 * - 后续替换为不同子 agent 引擎(如远端)
 */
export interface SubagentExecutionFactory {
    create(spec: WorkflowSubagentSpec, parentSession: unknown): SubagentExecution;
}
export declare const SubagentExecutionFactory: unique symbol;
export type WorkflowProgressEvent = {
    kind: 'workflow_run_started';
    record: WorkflowRunRecord;
} | {
    kind: 'workflow_run_finished';
    record: WorkflowRunRecord;
} | {
    kind: 'workflow_phase_started';
    runId: string;
    phase: string;
} | {
    kind: 'workflow_phase_finished';
    runId: string;
    phase: string;
} | {
    kind: 'workflow_agent_started';
    runId: string;
    agent: WorkflowAgentRecord;
} | {
    kind: 'workflow_agent_finished';
    runId: string;
    agent: WorkflowAgentRecord;
} | {
    kind: 'workflow_agent_cached';
    runId: string;
    agent: WorkflowAgentRecord;
};
export interface WorkflowProgressEmitter {
    emit(event: WorkflowProgressEvent): void;
}
export interface WorkflowRunDetail {
    record: WorkflowRunRecord;
    /** 该 run 的所有 phase(出现顺序);一个 run 可能没显式 phase,此时为空 */
    phases: WorkflowPhaseSummary[];
    /** 全部 agent 调用(按发起顺序) */
    agents: WorkflowAgentRecord[];
}
export interface WorkflowPhaseSummary {
    name: string;
    startedAt: number;
    endedAt?: number;
    /** 这个 phase 内的 agent 数 */
    agentCount: number;
    /** 这个 phase 内累计 tokens */
    tokens: number;
    /** finished 状态 */
    status: 'running' | 'completed';
}
export interface WorkflowManager {
    /**
     * 同步启动一次 workflow run,立刻返回 runId 与 promise(promise 在结束时 resolve record)。
     * Tool 层通常不 await 整体 promise,而是立刻返回 runId 给 UI。
     */
    start(input: WorkflowToolInput, ctx: WorkflowStartContext): Promise<WorkflowStartHandle>;
    /** 取消运行 */
    abort(runId: string, reason?: string): boolean;
    /**
     * 暂停指定 run。仅挡**新**的 agent spawn,**在飞 agent 不中断**、跑完进 cache。
     * 已 paused 时再调返回 false(幂等);run 不存在或已终态返回 false。成功置位返回 true,
     * 同时把 record.paused 设为 true 让 UI 切换 hint bar 文案。
     */
    pause(runId: string): boolean;
    /**
     * 恢复指定 run。把 record.paused 置 false,唤醒所有在 PauseGate 上挂起的 agent spawn。
     * 已 running 时再调返回 false(幂等);run 不存在或已终态返回 false。
     */
    resume(runId: string): boolean;
    /**
     * 中止某个**仍 running 的 sub-agent**(对齐 CC `skipWorkflowAgent` 语义)。
     * 不影响 run 整体,run 内其他在飞 agent 继续跑、新 agent 继续 spawn。
     * agent 不存在或已终态返回 false;成功调用 `SubagentExecution.abort('user-skip')` 返回 true。
     */
    abortAgent(runId: string, agentKey: string): boolean;
    /**
     * 重启某个 sub-agent(对齐 CC `retryWorkflowAgent` 语义)。**两步**:
     * 1. abort 该 agent 当前在飞实例(若有)
     * 2. 在 journal 写一条 `agent_invalidated`,使下次 resume 时该 cache 失效
     *
     * **不会**自动起新 run。重跑需要用户手动 resume(或后续版本扩展 auto-resume)。
     * agent 不存在返回 false;成功返回 true。
     */
    restartAgent(runId: string, agentKey: string): boolean;
    /** 取出仍持有的运行(active),按 startedAt desc */
    listActive(): WorkflowRunRecord[];
    /**
     * 取最近的所有 run(active + 最近 N 个已完成),按 startedAt desc。
     * 内存里保留最近 50 个,跨进程不持久化(crash 后看 journal)。
     */
    listRecent(limit?: number): WorkflowRunRecord[];
    /**
     * 取某个 run 的详情(phases + agents)。
     * 优先从内存索引拿;内存里没有(进程重启)时会尝试从 journal 重建。
     */
    getRunDetail(sessionId: string, runId: string): Promise<WorkflowRunDetail | undefined>;
    /**
     * 返回该 run 的脚本快照路径(供 audit / 后续重用)。
     * 主路径(对齐 CC v2.1):
     *   `~/.codebuddy/projects/<projectId>/<sessionId>/workflows/scripts/<workflowName>-wf_<runId>.js`
     * 文件可能不存在(快照失败/run 不存在),由调用方 fs.access 校验。
     */
    snapshotPath(sessionId: string, runId: string): string;
    /**
     * 把指定 run 的脚本快照保存为 saved workflow,可被 `/<name>` 调用。
     *
     * 失败时抛 Error,error.message 已是 UI 友好的人类可读理由(如
     * "Invalid workflow name ..." / "No script snapshot for run ..."),
     * 调用方(CLI / UI panel)只需直接展示。
     *
     * 同名直接覆盖(对齐 CC 行为)。registry.invalidate 由本方法负责。
     *
     * @returns 写入的目标路径(便于 UI 在成功时显示)
     */
    saveAs(sessionId: string, runId: string, name: string, scope: 'project' | 'user'): Promise<{
        targetPath: string;
    }>;
}
export interface WorkflowStartContext {
    sessionId: string;
    /**
     * 父级取消信号。abort 后本 workflow 一并停。
     *
     * 不要传主会话 abortController：TUI Esc 用它中断前台对话，后台 workflow
     * 应由 `/workflows` 的 x 或 InterruptHandler（SDK / Desktop 停止全部）显式 abort。
     */
    parentAbortSignal?: AbortSignal;
    cwd: string;
}
export interface WorkflowStartHandle {
    runId: string;
    record: WorkflowRunRecord;
    /** 终态 promise;Tool 层视场景决定是否 await */
    done: Promise<WorkflowRunRecord>;
}
export interface WorkflowRegistryEntry {
    name: string;
    scope: 'project' | 'user' | 'builtin';
    scriptPath: string;
    /** 取自脚本 meta.description(若解析成功) */
    description?: string;
    /** 取自脚本 meta.whenToUse(对齐 CC),供 UI / 命令补全显示副描述 */
    whenToUse?: string;
}
export interface WorkflowRegistry {
    list(): Promise<WorkflowRegistryEntry[]>;
    find(name: string): Promise<WorkflowRegistryEntry | undefined>;
    /** 清缓存,下次 list() 时重新扫盘。saveAs 落盘后用。 */
    invalidate?(): void;
}
