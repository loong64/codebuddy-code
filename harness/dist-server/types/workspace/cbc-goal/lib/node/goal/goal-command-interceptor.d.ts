/**
 * 把 `/goal ...` 文本当作本地命令执行，而不是当普通 prompt 透传给模型。
 *
 * 为什么需要它：CLI TUI 与旧 ACP 在进入 `AgentService.run` 之前就用
 * `CommandManager.executeLocalCommand` 分发了 `/goal`，但 server（harness / IDE）路径直接
 * 走 `runDefault(input)`。`/goal` 注册为 NON_MODEL 命令、`prompt` 为空，命令拦截器不会展开它，
 * 文本于是原样进入模型上下文（模型回复「/goal 不是可用 skill」）。
 *
 * 语义（与 GoalCommandExecutor 一致，除了没有目标时 pause / resume 是结构化子命令，不会被
 * 当成条件文本）：
 *   - `/goal`              → 显示当前目标 / 最近一次结果（不起轮）
 *   - `/goal clear|stop…`  → 清除目标（不起轮）
 *   - `/goal pause`        → 暂停（不起轮）
 *   - `/goal resume`       → 继续；暂停中的目标需要起轮，此时 kick-off 就是本次 run 的输入
 *   - `/goal <condition>`  → 设定目标；kick-off 就是本次 run 的输入
 *
 * 起轮不另开：宿主已经拥有这条 run，所以 kick-off 消息由 `GoalService.captureKickoff` 截下来，
 * 接在提问后面作为这条 run 的输入。不起轮的命令按 record-only 收尾，提问照样记进 history。
 *
 * history 与 ACP 宿主执行本地命令同形（#97819）：提问记成
 * `<command-name>/goal</command-name><command-args>…</command-args>`（隐藏上下文原样保留），
 * 其后是命令产出的目标状态行，再后是 kick-off（isMeta，不算新的一轮提问）。命令在这里就执行
 * （是否起轮要当场定），状态行与 kick-off 则由 {@link GoalCommandOutputAgentRunInterceptor}
 * 在 History 写入提问之后补写：此时提问还没进 history，ProviderData 等拦截器也还没给它盖章。
 */
import { AgentManager, AgentRunInterceptor, AgentRunRequest, SessionManager } from '../../../../../vendor/cbc-core/node/index.js';
import { type AgentInputItem } from '../../../../../vendor/cbc-shared/node/index.js';
import { Logger } from '../../../../telemetry/lib/common/index.js';
import { GoalService } from './goal-protocol.js';
import { parseGoalSlash } from './goal-utils.js';
/** 在 AgentSwitch（1600）之前、MessageQueue 入队仲裁（1800）之后：只处理已被本 run 接纳的输入。 */
export declare const GOAL_COMMAND_INTERCEPTOR_PRIORITY: number;
/** 紧跟在 History（1400）之后：提问已经记进 history，命令产出排在它后面。 */
export declare const GOAL_COMMAND_OUTPUT_INTERCEPTOR_PRIORITY: number;
interface GoalSlashTarget {
    part: {
        type: string;
        text: string;
    };
    parsed: NonNullable<ReturnType<typeof parseGoalSlash>>;
}
export declare class GoalCommandAgentRunInterceptor implements AgentRunInterceptor {
    priority: number;
    protected readonly goalService: GoalService;
    protected readonly agentManager?: AgentManager;
    protected readonly logger: Logger;
    protected init(): void;
    intercept(request: AgentRunRequest): Promise<void>;
    protected findTarget(input: AgentInputItem[]): GoalSlashTarget | undefined;
    protected isOverriddenByDynamicCommand(request: AgentRunRequest): Promise<boolean>;
    /** 与 ACP 宿主记录本地命令同形；隐藏上下文（前缀 / 尾随）原样放回。 */
    protected rewriteAsCommandLine(target: GoalSlashTarget): void;
}
/** History 写入 `/goal` 提问之后，补写命令产出；有 kick-off 时把它接进这条 run 的模型输入。 */
export declare class GoalCommandOutputAgentRunInterceptor implements AgentRunInterceptor {
    priority: number;
    protected readonly sessionManager: SessionManager;
    intercept(request: AgentRunRequest): Promise<void>;
}
export {};
