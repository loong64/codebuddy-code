import { Logger } from '@celljs/core';
import { SettingsManager } from '../../../../../node/settings/settings-protocol.js';
import { type Session } from '../../../../../vendor/cbc-core/node/index.js';
import { EventService } from '../../../../telemetry/lib/common/index.js';
import { type Checkpoint, type CheckpointFileChangeStats, type CheckpointRestoreDiff, CheckpointService, type FileChangeDetection, type FileVersion, FileVersionManager, FileVersionStore } from './checkpoint-protocol.js';
export declare class CheckpointServiceImpl implements CheckpointService {
    prepareReplacementFiles(session: Session, before: string): Promise<unknown>;
    restoreReplacementFiles(session: Session, plan: unknown): Promise<void>;
    protected readonly logger: Logger;
    private readonly toolWrites;
    private hasSessionChangesSnapshotConsumer;
    /** #141406：广播诊断，写入时才读取注入的 logger。 */
    private readonly broadcastDiagnosticsLogger;
    private lastBroadcastRevision;
    /** 按会话单飞合并异步 checkpoint 广播，避免批量写文件时并发发起数百趟全量扫盘与 diff。 */
    private readonly activeBroadcasts;
    protected readonly settingsManager: SettingsManager;
    protected readonly fileVersionStore: FileVersionStore;
    protected readonly fileVersionManager: FileVersionManager;
    protected readonly eventService?: EventService;
    protected init(): void;
    createCheckpoint(session: Session, options?: {
        autoAddToHistory?: boolean;
        throwOnError?: boolean;
        messageId?: string;
        isSnapshotUpdate?: boolean;
        filePath?: string;
        changeDetection?: FileChangeDetection;
    }): Promise<Checkpoint | undefined>;
    revertToCheckpoint(session: Session, checkpoint: Checkpoint, scope: import('./checkpoint-protocol.js').RevertScope): Promise<void>;
    getRewindableCheckpoints(session: Session, options?: {
        fileDetails?: boolean;
        detailMessageId?: string;
    }): Checkpoint[];
    /**
     * 按 user 消息 UUID 定位 checkpoint。
     *
     * 对齐 Claude Code `rewind_files` 语义：查找该 user 消息**发送之前**的
     * 文件快照。cbc 中 `createCheckpoint` 是在 user 消息进入历史 + tool 执行**之前**
     * 拍照，因此 snapshot.messageId === userMessageId 的那份快照恰好是「该 user
     * 消息发送前」的磁盘状态。
     *
     * 严格约束：
     * 1. userMessageId 必须存在于活跃历史链中（非活跃分支的消息不能作为目标）。
     * 2. 该消息必须是 real user message（非 assistant / tool_call）。
     * 3. 必须存在与之关联的 FileHistorySnapshotItem。
     *
     * 三条约束任一不满足即返回 undefined，交由上层生成对齐 Claude 的错误文案。
     */
    findCheckpointByUserMessageId(session: Session, userMessageId: string): Checkpoint | undefined;
    describeFileRestore(session: Session, targetCheckpoint: Checkpoint, options?: {
        includePatch?: boolean;
    }): Promise<CheckpointRestoreDiff>;
    private resolveCheckpointFileState;
    private describeOutsideWorkspaceFiles;
    private outsideFileMatchesTarget;
    hydrateCompactedRewindPoints(session: Session): Promise<void>;
    hasRewindableCheckpoint(session: Session): boolean;
    getLatestCheckpoint(session: Session): Checkpoint;
    private getLatestCheckpointForRestore;
    /** 当前快照中可恢复的部分；不修改 session.checkpoint。 */
    private getWorkspaceCheckpointForRestore;
    private getLatestCheckpointAtCwd;
    private findLatestHistorySnapshot;
    ensureFileBackup(session: Session, filePath: string): Promise<FileVersion | undefined>;
    cancelFileWrite(session: Session, filePath: string): Promise<void>;
    settleFileWrite(session: Session, filePath: string): Promise<void>;
    isFileBackupCurrent(session: Session, backupFileName: string, filePath: string): Promise<boolean>;
    shouldSkipCheckpoint(session: Session): Promise<boolean>;
    compareWithCurrentFiles(session: Session, targetCheckpoint: Checkpoint): Promise<CheckpointFileChangeStats>;
    private get sessionManager();
    /**
     * revert 前强制刷新 session.checkpoint 到最新磁盘文件状态。
     * 不写入 history（autoAddToHistory=false），仅更新内存中的 version/backup。
     */
    private refreshCheckpointBeforeRevert;
    /** 回退写入的是检查点自己的备份，按工具写入记账，之后不被当成外部改动。 */
    private revertFiles;
    private restoreFile;
    private deleteFile;
    private fileExists;
    private updateHistory;
    private isCheckpointingEnabled;
    private convertCheckpointToSnapshot;
    /**
     * 获取包含 snapshot 的活跃历史记录
     *
     * HistoryUtils.getActiveHistory 通过 parentId 链遍历构建活跃历史，
     * 但 FileHistorySnapshotItem 是按 messageId 关联的 fact，不在 parentId 链上，
     * 因此不会被 getActiveHistory 收录。
     *
     * 本方法在 getActiveHistory 的结果基础上，从 session.history 中找到
     * 属于活跃对话链的 snapshot（通过 snapshot.messageId 关联用户消息），
     * 并将它们插入到正确的位置。
     */
    private getActiveHistory;
    private snapshotCheckpointForBroadcast;
    /**
     * 按会话单飞调度异步 checkpoint 广播：当前会话已有广播在途时，只保留最新一次待发快照
     * 并在当前广播结束后再跑一趟（保留最新一次调用时的 AsyncLocalStorage 轮次上下文），
     * 避免单轮写入数百个文件时并发发起数百趟全量扫盘与 diff。
     */
    private scheduleCheckpointBroadcast;
    /**
     * 构建 CheckpointInfo 并通过 ACP 广播到所有客户端。
     * 发送文件列表、changeType 和每个文件的 additions/deletions/diff。
     */
    broadcastCheckpointNotification(session: Session, checkpoint: Checkpoint): Promise<void>;
}
