import { AgentManager, type ContextCompactResult, ContextCompactSummarizer, type IdleQueueDrainService as IdleQueueDrainServiceContract, type InterruptionService as InterruptionServiceContract, type ManualCompactCommandOptions, type ManualCompactOptions, type ManualCompactRequestHandler as ManualCompactRequestHandlerContract, type Session, SessionHookManager, SessionManager, SessionRunStateMachine } from '../../../vendor/cbc-core/node/index.js';
import { type AgentInputItem } from '../../../vendor/cbc-shared/node/index.js';
import { ProductManager } from '../../../workspace/product/lib/common/index.js';
import { Logger } from '../../../workspace/telemetry/lib/common/index.js';
import { ConsoleManager } from '../../console';
import { type ManualCompactCommand } from './manual-compact-command';
export { extractManualCompactCommand, isManualCompactCommandCandidate } from './manual-compact-command';
/** Resolves built-in commands and owns external manual compaction windows. */
export declare class ManualCompactRequestHandlerImpl implements ManualCompactRequestHandlerContract {
    protected readonly agentManager: AgentManager;
    protected readonly contextCompactSummarizer: ContextCompactSummarizer;
    protected readonly logger: Logger;
    protected readonly consoleManager: ConsoleManager;
    protected readonly stateMachine: SessionRunStateMachine;
    protected readonly sessionManager: SessionManager;
    protected readonly interruptionService?: InterruptionServiceContract;
    protected readonly idleQueueDrainService?: IdleQueueDrainServiceContract;
    protected readonly productManager: ProductManager;
    protected readonly sessionHookManager: SessionHookManager;
    private operations?;
    resolveCommand(input: string | AgentInputItem[], session: Session): Promise<ManualCompactCommand | undefined>;
    tryHandle(input: string | AgentInputItem[], session: Session): Promise<boolean>;
    /** Shared text-command admission; host callbacks only observe ownership and persisted history. */
    compactCommandWithResult(session: Session, input: string | AgentInputItem[], options?: ManualCompactCommandOptions): Promise<ContextCompactResult>;
    /** Print/stream-json owns a separate completion frame for maintenance requests. */
    private isPrintSession;
    /**
     * print 模式的手动 `/compact`：与 TUI 一样走压缩编排、由统一入口写入，
     * 使用默认 PreMessage 策略。
     *
     * 本轮不发起模型对话 run，因此要自己承担这一轮的记账：登记请求归属、
     * 写一条可见的 `/compact` 记录，并把「本请求已完成」交给视图输出终态。
     */
    private compactForPrint;
    compact(session: Session, options?: Pick<ManualCompactOptions, 'customInstructions' | 'waitForIdle' | 'emitSessionStart'>): Promise<boolean>;
    compactWithResult(session: Session, options?: ManualCompactOptions): Promise<ContextCompactResult>;
    /** Claims an idle maintenance window and reports every exit to the calling host. */
    private runCompact;
    private claimIdleCompactWindow;
    private waitForIdleOrApproval;
    private hasPendingApproval;
}
