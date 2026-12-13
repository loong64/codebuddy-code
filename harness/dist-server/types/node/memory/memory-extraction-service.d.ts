/**
 * Memory Extraction Service
 *
 * 对话结束后，自动从对话中提取值得记住的信息并保存到记忆目录。
 * 使用 PromptSuggestionService 的架构模式（复用 RunState + RunnerProvider）。
 *
 * 触发方式：通过 MemoryExtractionStopHook 在 HookEvent.STOP 时 fire-and-forget。
 */
import { RunnerProvider, Session, SessionManager } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { FileLockService } from '../lock';
import { SettingsManager } from '../settings';
export declare const MemoryExtractionService: unique symbol;
/**
 * 主仓库与各 worktree 共用同一个记忆目录，多个 CLI 进程可能同时提取。
 * 锁名按记忆目录派生，保证同一目录的提取跨进程串行。
 */
export declare function memoryExtractionLockName(memoryDir: string): string;
export interface MemoryExtractionService {
    /**
     * 异步触发记忆提取（不阻塞）
     */
    extractAsync(session: Session): void;
    /**
     * 等待提取完成（headless 模式下使用）
     */
    waitForExtraction(): Promise<void>;
    /**
     * 检查功能是否启用
     */
    isEnabled(): Promise<boolean>;
}
export declare class MemoryExtractionServiceImpl implements MemoryExtractionService {
    protected readonly runnerProvider: RunnerProvider;
    protected readonly sessionManager: SessionManager;
    protected readonly settingsManager: SettingsManager;
    protected readonly logger: Logger;
    protected readonly fileLockService: FileLockService;
    /** 是否正在提取 — 防止本进程内并发；跨进程互斥由记忆目录文件锁保证 */
    private inProgress;
    /** 上一次提取处理到的消息 ID */
    private cursorMessageId?;
    protected init(): void;
    isEnabled(): Promise<boolean>;
    /** 最近一次提取的 Promise，用于 headless 模式等待完成 */
    private lastExtractionPromise?;
    extractAsync(session: Session): void;
    /** 等待提取完成（headless 模式下使用） */
    waitForExtraction(): Promise<void>;
    private doExtract;
    private acquireExtractionLock;
    /**
     * 截取上次提取游标之后的消息列表
     *
     * @param history 会话历史
     * @param fallbackToAllOnMiss 游标未命中（如被压缩移除）时是否回退为全部历史
     */
    private messagesAfterCursor;
    /**
     * 计算自上次提取以来的新消息数量
     */
    private countMessagesAfterCursor;
    /**
     * 判断单个内容块是否为写入记忆目录的 Write/Edit 调用
     */
    private isMemoryWriteBlock;
    /**
     * 检查主 agent 是否已写入记忆文件
     */
    private didMainAgentWriteMemory;
    /**
     * 推进 cursor 到最新消息
     */
    private advanceCursor;
}
