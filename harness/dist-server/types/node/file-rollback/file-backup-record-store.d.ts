import { type Session, SessionStore } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { type FileBackupRecord, type FileBackupRecordStore as FileBackupRecordStoreContract } from './file-rollback-service-protocol';
/**
 * 把文件路径归一为跨账本去重/排除的比较键。
 *
 * file-history 快照按会话记录的 cwd 展开路径（如 macOS `/var/...` 或 `/tmp/...` 软链路径），
 * 而 sandbox-center 返回的是内核/realpath 解析后的物理路径（如 `/private/var/...`）。
 * 复用 `toBackupPayloadPath`（对已删文件向上解析最深已存在祖先的 realpath 再拼回尾段），
 * 避免两套账本在预览里重复列出或在恢复时重复写同一文件。
 */
export declare function canonicalRollbackCompareKey(filePath: string): string;
/** 使用独立 JSONL sidecar 保存 request→commit 关联，不污染会话 history。 */
export declare class FileBackupRecordStoreImpl implements FileBackupRecordStoreContract {
    protected readonly logger: Logger;
    protected readonly sessionStore: SessionStore;
    private readonly writeTails;
    append(session: Session, record: FileBackupRecord): Promise<void>;
    list(session: Session): Promise<FileBackupRecord[]>;
    private getFilePath;
    private resolveSessionCwd;
    private isRecord;
}
