import type { Session } from '../../../../../vendor/cbc-core/node/index.js';
import type { Checkpoint, CheckpointFileChangeStats, FileVersion, RevertScope } from '../../../../../vendor/cbc-shared/node/index.js';
export type { CheckpointBroadcastEvent, FileChangeType, CheckpointBroadcastFile, CheckpointBroadcastInfo, RevertScope, FileVersion, Checkpoint, CheckpointFileChangeStats, } from '../../../../../vendor/cbc-shared/node/index.js';
/** Filesystem changes required to restore a checkpoint, independent of wire protocol. */
export interface CheckpointRestoreDiff {
    changes: Array<{
        path: string;
        operation: 'add' | 'modify' | 'delete';
    }>;
    /** Optional current → target text preview; may cover only a subset of changes. */
    patch?: {
        format: 'git_patch';
        text: string;
    };
    /**
     * Tracked files that differ from the target but are outside the restore roots.
     * They carry no restore authority, so they are never written and never appear in `changes`;
     * they are reported only so callers can tell the user they will keep their current content.
     */
    unavailable?: Array<{
        path: string;
        reason: 'outside_workspace';
    }>;
}
/**
 * 已跟踪文件"自最新备份以来是否变化"的判定方式。
 * - 'content'：逐字节比较当前文件与最新备份（默认）。
 * - 'metadata'：本进程确认过路径仍指向同一个文件对象（dev/ino）、且确认后未被写过时直接判定未变、
 *   不读内容；否则与 'content' 相同。只用于会话边界的自动快照（#166155）。
 */
export type FileChangeDetection = 'content' | 'metadata';
export declare const CheckpointService: unique symbol;
export declare const FileVersionStore: unique symbol;
export declare const FileVersionManager: unique symbol;
export declare const FileTrackService: unique symbol;
export declare const FileVersionUpdateStrategy: unique symbol;
/**
 * Checkpoint 服务 - 负责 checkpoint 的生命周期管理
 */
export interface CheckpointService {
    prepareReplacementFiles(session: Session, before: string): Promise<unknown>;
    restoreReplacementFiles(session: Session, plan: unknown): Promise<void>;
    /**
     * 创建 checkpoint
     *
     * @param session - 会话对象
     * @param options - 可选配置
     * @param options.autoAddToHistory - 是否自动添加到 session history (默认 true)
     * @param options.messageId - 快照关联的消息ID (默认为空)
     * @param options.isSnapshotUpdate - 是否为快照更新 (默认 false)
     * @param options.filePath - 只更新该路径的文件版本 (默认更新全部已跟踪文件)
     * @param options.changeDetection - 已有备份的文件如何判定变化 (默认 'content'，逐字节比较)；
     *   回退前刷新、写前备份等需要精确 preimage 的路径必须保持默认
     * @returns 创建的 checkpoint,无需创建时返回 undefined
     */
    createCheckpoint(session: Session, options?: {
        autoAddToHistory?: boolean;
        throwOnError?: boolean;
        messageId?: string;
        isSnapshotUpdate?: boolean;
        filePath?: string;
        changeDetection?: FileChangeDetection;
    }): Promise<Checkpoint | undefined>;
    /** 回退到指定 checkpoint */
    revertToCheckpoint(session: Session, checkpoint: Checkpoint, scope: RevertScope): Promise<void>;
    /**
     * 获取可回退的 checkpoint 列表。`fileDetails: false` 只返回锚点索引（无快照表与文件统计），
     * 仅供列表类调用方使用；`detailMessageId` 只为该锚点展开快照表与文件统计，其余锚点仅返回索引。
     */
    getRewindableCheckpoints(session: Session, options?: {
        fileDetails?: boolean;
        detailMessageId?: string;
    }): Checkpoint[];
    /**
     * 按 user 消息 UUID 定位 checkpoint。
     *
     * 用于对齐 Claude Code `--rewind-files <user-message-id>` / stream-json
     * `control_request { subtype: 'rewind_files', user_message_id }` 的语义：
     * 找到「该 user 消息发送之前」的文件快照（即以该 user 消息 id 作为
     * FileHistorySnapshotItem.snapshot.messageId 关联的那份快照）。
     *
     * 严格校验：目标 id 必须存在于**活跃历史链**中，且必须是 real user message。
     * 若目标不是 user 消息、或没有对应快照，返回 undefined。
     *
     * @param session 会话对象
     * @param userMessageId 目标 user 消息的 id
     * @returns 找到的 Checkpoint；否则 undefined
     */
    findCheckpointByUserMessageId(session: Session, userMessageId: string): Checkpoint | undefined;
    /** Describe the current workspace → checkpoint file transition. */
    describeFileRestore(session: Session, checkpoint: Checkpoint, options?: {
        includePatch?: boolean;
    }): Promise<CheckpointRestoreDiff>;
    /** 按需为压缩截断会话补水 `compactedRewindPoints`（供 Rewind 入口调用，避免阻塞会话打开）。 */
    hydrateCompactedRewindPoints?(session: Session): Promise<void>;
    /** 是否有可回退的 checkpoint */
    hasRewindableCheckpoint(session: Session): boolean;
    /** 获取最新的 checkpoint */
    getLatestCheckpoint(session: Session): Checkpoint;
    /** 判断当前会话是否应该跳过 checkpoint 创建 */
    shouldSkipCheckpoint(session: Session): Promise<boolean>;
    /**
     * 保证已跟踪文件的"当前磁盘内容"在 file-history 里有一份内容逐字节相同的备份，并返回其版本。
     *
     * 写前备份（ToolManager.createFileBackupBeforeExecute）只在首次跟踪时存一份，同一轮里随后的
     * 每一刀改前内容并没有对应备份，ACP DiffChange 的 backup 引用（#156509）因此指不到"这一刀"
     * 的 preimage。本方法让每次写前都补齐：磁盘内容与最新备份一致则复用，否则存成新版本。
     *
     * 只更新内存中的 fileSnapshots，不写 history、不广播（随后的写后 checkpoint 会一并落盘）。
     * 备份失败直接抛出（fail-closed），由调用方中止写入。
     *
     * @returns 更新后的 FileVersion；会话跳过 checkpoint 或文件未被跟踪时返回 undefined
     */
    ensureFileBackup(session: Session, filePath: string): Promise<FileVersion | undefined>;
    /**
     * 工具结束（成功或失败、PostToolUse 之后）时调用，与 ensureFileBackup 成对。记下写完后的文件状态，
     * 会话累计快照据此区分工具写入与外部改动。失败不抛出。
     */
    settleFileWrite(session: Session, filePath: string): Promise<void>;
    /**
     * 写前备份后工具没有真正开始执行（取消或前置步骤失败）时调用，代替 settleFileWrite：
     * 撤销这次写入登记，不把此刻的磁盘内容认证为工具写入。失败不抛出。
     */
    cancelFileWrite(session: Session, filePath: string): Promise<void>;
    /** 备份是否存在且与 filePath 当前磁盘内容逐字节相同（校验 backup 引用确实是"这一刀"的 preimage） */
    isFileBackupCurrent(session: Session, backupFileName: string, filePath: string): Promise<boolean>;
    /**
     * 对比当前磁盘文件与目标快照的差异统计
     * @param session 当前会话
     * @param targetCheckpoint 目标快照（回退目标）
     * @returns 文件变化统计信息
     */
    compareWithCurrentFiles(session: Session, targetCheckpoint: Checkpoint): Promise<CheckpointFileChangeStats>;
    /**
     * 广播 checkpoint 文件变更通知到 ACP 客户端
     * 基于 checkpoint 的 fileSnapshots 计算 diff 并发送
     */
    broadcastCheckpointNotification(session: Session, checkpoint: Checkpoint): Promise<void>;
}
/** 文件版本存储服务 - 底层存储接口 */
export interface FileVersionStore {
    /** 创建文件版本备份 */
    save(sessionId: string, fileVersion: FileVersion): Promise<void>;
    /** 获取备份文件内容 */
    get(sessionId: string, backupFileName: string): Promise<string | undefined>;
    /**
     * Compare a backup with a live file without materializing either file.
     * Returns undefined when the backup does not exist.
     */
    equalsFile(sessionId: string, backupFileName: string, filePath: string): Promise<boolean | undefined>;
    /**
     * 返回值语义同 equalsFile。本进程保存该备份时复制的、或逐字节比较确认过与它相同的文件对象，
     * 若路径仍指向它（dev/ino 相同）且此后未被写过，直接返回 true、不读取内容；其余情况调用
     * equalsFile，结果相同时记下这次确认。
     */
    isUnchangedSinceBackup(sessionId: string, backupFileName: string, filePath: string): Promise<boolean | undefined>;
    /** 删除指定 sessionId 的所有文件快照 */
    cleanup(sessionId: string): Promise<void>;
}
/** 文件版本管理器 - 负责单个文件的版本变更管理 */
export interface FileVersionManager {
    /** 更新文件版本 */
    update(sessionId: string, fileVersion: FileVersion, isSnapshotUpdate?: boolean, changeDetection?: FileChangeDetection): Promise<FileVersion | undefined>;
}
/** 文件版本更新策略上下文 */
export interface FileVersionUpdateStrategyContext {
    /** 会话 ID */
    sessionId: string;
    /** 文件版本对象 */
    fileVersion: FileVersion;
    /** fileVersion.filePath 文件是否存在 */
    fileExists: boolean;
    /** 是否为快照更新 (工具调用时的首次跟踪) */
    isSnapshotUpdate: boolean;
    /** 已有备份的文件如何判定变化，未指定时为 'content' */
    changeDetection?: FileChangeDetection;
}
/** 文件版本更新策略接口 */
export interface FileVersionUpdateStrategy {
    /** 策略优先级(数字越大优先级越高) */
    priority: number;
    /** 判断是否匹配当前策略 */
    matches(context: FileVersionUpdateStrategyContext): boolean;
    /** 应用更新策略 */
    apply(context: FileVersionUpdateStrategyContext): Promise<FileVersion>;
}
/** 文件跟踪服务 */
export interface FileTrackService {
    /** 跟踪文件 */
    trackFile(session: Session, filePath: string): Promise<boolean>;
}
