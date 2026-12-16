import { type FSWatcher } from 'node:fs';
import { AuthenticationStorage, type AuthenticationStorageCleanOptions, type AuthenticationStorageStoreOptions, AuthSession } from '../../workspace/authentication/lib/common/index.js';
import { FilePathService } from '../../workspace/core/lib/common/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { Subject } from 'rxjs';
import { ProductEnvService } from '../product';
/** Which CLI wrote the logout marker: the host that launched it and how it runs. */
export declare function cliLogoutEvidence(argv?: readonly string[]): Record<string, string>;
export declare class FileAuthenticationStorage implements AuthenticationStorage {
    protected readonly filePathService: FilePathService;
    protected readonly productManager: ProductManager;
    protected readonly productEnvService: ProductEnvService;
    protected readonly logger: Logger;
    storeSessionSubject: Subject<AuthSession | undefined>;
    /**
     * CODEBUDDY_CREDENTIALS_IN_MEMORY=1（server 缺省）时的唯一登录态载体：
     * 凭据文件的读/写/锁/watcher 全部不发生，pod 上不留凭据落盘痕迹。
     * 宿主注入的 env token 走 custom-token storage，不经此类。
     */
    private memorySession;
    private watcher;
    private watcherRetryTimer;
    private watcherStableTimer;
    private watcherRetryDelayMs;
    private externalChangeTimer;
    private readonly reconcileMutex;
    private disposed;
    private selfLogoutMarkerValue;
    protected initialize(): void;
    protected credentialsInMemory(): boolean;
    priority(): Promise<number>;
    store(session: AuthSession, options?: AuthenticationStorageStoreOptions): Promise<void>;
    restore(): Promise<AuthSession | undefined>;
    beginLogout(): Promise<string | undefined>;
    clean(options?: AuthenticationStorageCleanOptions): Promise<boolean>;
    /**
     * Watch the parent directory instead of the auth-file inode. Both this
     * storage and the WorkBuddy owner commit with temp-file + rename, which
     * replaces the inode and would detach a watcher bound directly to the file.
     *
     * Activation reads storage directly before dispatch. The watcher is only
     * responsible for auth changes that happen after the CLI becomes active.
     */
    private initializeWatcher;
    protected createDirectoryWatcher(directory: string, listener: (eventType: 'rename' | 'change', filename: string | null) => void): FSWatcher;
    private scheduleExternalReconcile;
    private reconcileExternalChange;
    private readAndApplyFinalState;
    private writeLogoutMarker;
    private isSelfLogoutMarker;
    private ownsLogoutMarker;
    private retireLogoutMarker;
    private ensureSerializedSession;
    private encodeSession;
    private decodeSession;
    private scheduleCredentialMigration;
    /**
     * 迁移写盘前回读临时文件校验：用字段 codec 尝试解密还原。
     *
     * 迁移把 legacy 明文重写为含密文字段的凭证文件，若序列化/落盘损坏会导致
     * 下次读取解密失败、丢失会话。此处在 rename 之前先回读临时文件并 decode，
     * 任一敏感字段无法解密即抛错——writeCredentialFileAtomically 会清理临时文件、
     * 保留原文件，迁移失败仅经 onFailure 记录，不影响正常登录写入路径。
     */
    private verifyMigratedAuthFile;
    private createAuthCodec;
    private createCredentialFailureReporter;
    private restoreBackupIfAbsent;
    private scheduleWatcherRetry;
    private scheduleWatcherStableReset;
    private clearWatcherStableTimer;
    protected dispose(): void;
    getAuthSavePath(): Promise<string>;
}
