/**
 * WorkflowManager —— Tool 层与 workflow 内部世界之间的 facade(聚合根)。
 *
 * 单一职责:
 * - 把 ToolInput → 跑通(resolver / parser / compiler / runner)的编排
 * - 维护 active runs 索引(给 /workflows 列表用)
 * - 把 abort 信号桥接到 runner 的 abortController
 *
 * 不负责:
 * - 子 agent spawn(spawner 自己干)
 * - 编译/解析(parser/compiler)
 * - vm 上下文(runner)
 *
 * 依赖方向:外层 Tool 仅依赖此类。
 */
import { Logger } from '../../../../telemetry/lib/common/index.js';
import { WorkflowExecution } from './workflow-execution.js';
import type { WorkflowCompiler, WorkflowManager, WorkflowParser, WorkflowProgressEmitter, WorkflowRunDetail, WorkflowRunner, WorkflowRunRecord, WorkflowSourceResolver, WorkflowStartContext, WorkflowStartHandle, WorkflowSubagentSpawner, WorkflowToolInput } from './workflow-protocol.js';
export declare class WorkflowManagerImpl implements WorkflowManager {
    protected readonly logger: Logger;
    protected readonly resolver: WorkflowSourceResolver;
    protected readonly parser: WorkflowParser;
    protected readonly compiler: WorkflowCompiler;
    protected readonly runner: WorkflowRunner;
    protected readonly spawner: WorkflowSubagentSpawner;
    protected readonly progressEmitter: WorkflowProgressEmitter;
    private readonly active;
    /** 最近完成的 run(LRU,长度上限 RECENT_RUNS_LIMIT,新的在尾部) */
    private readonly recent;
    start(input: WorkflowToolInput, ctx: WorkflowStartContext): Promise<WorkflowStartHandle>;
    /**
     * 由 Runner 在 execution 创建好后回调,让 Manager 持有 execution 引用。
     * 这样 listActive() 能拿到实时 phase/agent 进度,getRunDetail() 能取 phases/agents。
     */
    attachExecution(runId: string, execution: WorkflowExecution): void;
    /**
     * Runner 每次 emit progress 后可调一次,把 Execution 的实时统计同步到 active record。
     * 实现里只更新计数字段,不创建新对象,保持 listActive() 引用稳定。
     */
    syncProgress(runId: string): void;
    abort(runId: string, reason?: string): boolean;
    pause(runId: string): boolean;
    resume(runId: string): boolean;
    abortAgent(runId: string, agentKey: string): boolean;
    /**
     * 两步操作:
     *  1) abort 该 agent 在飞实例(若有);abort 后 spawn 走 catch 路径写一条 error finished
     *  2) journal 落 agent_invalidated,使下次 resume 该 run 时此 cache key 不命中
     *
     * **不**自动起新 run。用户要看到重跑效果,需要手动 resume(后续 PR 可加 auto-resume)。
     *
     * 返回:
     *  - true:成功发起 abort + 落 invalidated entry(durability 缺失时仍返回 true,因为
     *    abort 部分成功了 —— 用户视角"按下 r 起作用了")
     *  - false:run/execution 都没有,完全 no-op
     */
    restartAgent(runId: string, agentKey: string): boolean;
    listActive(): WorkflowRunRecord[];
    listRecent(limit?: number): WorkflowRunRecord[];
    getRunDetail(_sessionId: string, runId: string): Promise<WorkflowRunDetail | undefined>;
    /**
     * 返回 runId 对应的脚本快照路径(若存在),供 audit / 后续重用。
     * 调用方负责 copy 到目标 registry 目录。
     *
     * 主路径(对齐 CC v2.1):
     *   `~/.codebuddy/projects/<projectId>/<sessionId>/workflows/scripts/<workflowName>-wf_<runId>.js`
     *
     * Manager 不知道脚本曾经落到的真实文件名(sourceRunId 由首次 run 决定),
     * 因此通过 active/recent 索引把 runId → record.scriptPath 直接读出来。
     */
    snapshotPath(sessionId: string, runId: string): string;
    /**
     * R1 领域下沉:CLI(/save-workflow)与 UI(WorkflowSavePanel)共享同一段保存逻辑。
     *
     * 关键步骤:
     *   1. 校验 name 合法
     *   2. 找脚本快照(snapshotPath → fs.access);找不到 → 抛
     *   3. mkdir -p 目标目录(0755) + copyFile 覆盖
     *   4. registry.invalidate()(没有 registry 实例就跳过,/workflows 下次扫到)
     *
     * 失败统一抛 Error,error.message 已是用户友好字符串。
     */
    saveAs(sessionId: string, runId: string, name: string, scope: 'project' | 'user'): Promise<{
        targetPath: string;
    }>;
    /** 与 SaveWorkflowCommandExecutor 保持一致;改这里要同步 CLI 帮助文案。 */
    private static readonly SAFE_NAME_RE;
    /** registry 是 Optional 依赖,容器没注册就静默跳过(/workflows 下次扫到)。 */
    private invalidateRegistry;
    /**
     * 通知 CommandManager 重扫 saved workflow,把新工作流注册成 `/<name>` 命令。
     *
     * 用 ContainerUtil.get 而不是 @Autowired —— 在 saveAs 真正运行时才取实例,
     * 避免装配阶段的循环依赖(workflow ↔ command),也对单测容器未起友好。
     *
     * 静态 import 仅拿 Symbol(纯常量,不触发实现侧装配),不会形成 import-time 循环。
     */
    private refreshCommands;
    /**
     * 拿当前 Session 实例。workflow 由当前 session 起,直接读 SessionManager.getCurrent()。
     * 拿不到时 spawner 在执行期会抛 WorkflowSandboxError。
     */
    private resolveSession;
    /**
     * 把脚本落到新布局:
     *   `~/.codebuddy/projects/<projectId>/<sessionId>/workflows/scripts/<workflowName>-wf_<runId>.js`
     *
     * 复用规则(对齐 CC):
     * - 同 sessionId 下的 scripts/ 目录里,如果已有同 contentHash 的 `<workflowName>-wf_*.js`,
     *   直接复用其文件名,不重复落盘 —— 避免反复跑同一脚本写出 N 个相同内容文件。
     * - 落盘成功后,把最终路径回写到对应 active record 的 scriptPath,Runner 拿来写主记录。
     *
     * 失败仅 logger.warn,run 仍继续执行(脚本快照不是必备,丢了仅 audit/重放路径找不到)。
     */
    private persistScriptSnapshot;
    /**
     * 在 scriptsDir 下找形如 `<workflowName>-wf_*.js` 的文件,逐个读首部做 hash 比对。
     * 命中即返回路径;未命中或 ENOENT → undefined。
     *
     * 性能注:scriptsDir 通常 ≤几十个文件,且 hash 比对只在首次 run 启动时发生一次,可接受。
     * 若未来文件数膨胀可考虑维护 .codebuddy/projects/<id>/<sid>/workflows/scripts/index.json。
     */
    private findExistingScriptByHash;
    private sha256;
    private finalizeRun;
    private buildDetailFromExecution;
    /**
     * 推断"一句话描述",优先级:
     *   1. meta.description
     *   2. args 是字符串(CC v2.1 标准形态) → 直接截断
     *   3. args 是对象且有 .question(老形态兜底,保留兼容)
     *
     * **OOM 防护 · 父串不钉**:args/question 分支的 200 字符截断 走
     * `truncateAndCopyString` —— description 会经 `initialRecord` → `finalRecord`
     * → `recent[].record`(队列上限 50)长期驻留;直接 `.slice(0, 200)` 会让
     * substring 共享原始 args 的 backing buffer,一段几十 KB 的用户输入被 200
     * 字符预览钉住。长度语义保持不变(≤200 原样、>200 截到 200,不带 marker)。
     * meta.description 走 JSDoc 元数据、既不是 slice 也无长度截断,保留原逻辑。
     */
    private deriveDescription;
}
