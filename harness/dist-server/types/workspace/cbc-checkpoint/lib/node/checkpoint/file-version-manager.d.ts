import { Logger, Provider } from '@celljs/core';
import { type FileChangeDetection, FileVersion, FileVersionManager, FileVersionStore, FileVersionUpdateStrategy } from './checkpoint-protocol.js';
export declare class FileVersionManagerImpl implements FileVersionManager {
    protected readonly logger: Logger;
    protected readonly fileVersionStore: FileVersionStore;
    protected readonly strategyProvider: Provider<FileVersionUpdateStrategy>;
    protected init(): void;
    /** 更新文件版本 */
    update(sessionId: string, fileVersion: FileVersion, isSnapshotUpdate?: boolean, changeDetection?: FileChangeDetection): Promise<FileVersion | undefined>;
}
