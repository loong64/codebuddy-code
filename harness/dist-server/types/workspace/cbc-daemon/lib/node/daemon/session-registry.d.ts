import { type ISessionRegistry, type PidFileEntry, type SessionKind } from './daemon-protocol.js';
/**
 * Worker 注册表 — 统一的进程发现和管理
 *
 * 存储位置: ~/.codebuddy/sessions/<pid>.json（本地进程）
 *           ~/.codebuddy/sessions/manual-<id>.json（手动添加的远程 worker）
 *
 * 本地进程通过 kill -0 检测存活，手动远程 worker 通过心跳超时检测。
 * 完全替代原有的 InstanceRegistryService。
 */
export declare class SessionRegistryImpl implements ISessionRegistry {
    private registered;
    private cleanupRegistered;
    private heartbeatTimer;
    /** 互斥锁——串行化 update() 调用，防止并发读-改-写损坏 JSON */
    private updateMutex;
    getSessionsDir(): string;
    getCurrentPid(): number;
    isProcessIdentityCurrent(entry: PidFileEntry): Promise<boolean>;
    private getPidFilePath;
    private getManualFilePath;
    register(entry: Omit<PidFileEntry, 'pid'>): Promise<void>;
    unregister(): Promise<void>;
    update(patch: Partial<Pick<PidFileEntry, 'sessionId' | 'status' | 'waitingFor' | 'name' | 'updatedAt' | 'endpoint' | 'url' | 'mode' | 'meta' | 'lastHeartbeat' | 'version' | 'os' | 'arch' | 'hostname' | 'configuredPort' | 'configuredHost' | 'connectedChannels'>>): Promise<void>;
    private doUpdate;
    /** Readers must see a complete old/new entry, never a truncated live PID file. */
    protected publishEntry(file: string, entry: PidFileEntry): Promise<void>;
    list(filter?: {
        kind?: SessionKind;
    }): Promise<PidFileEntry[]>;
    find(pidOrName: string): Promise<PidFileEntry | undefined>;
    cleanup(): Promise<number>;
    addManual(entry: Omit<PidFileEntry, 'pid'> & {
        url: string;
    }): Promise<PidFileEntry>;
    removeManual(idOrName: string): Promise<void>;
    startHeartbeat(): void;
    stopHeartbeat(): void;
    private registerExitCleanup;
    private parsePidFromFilename;
    private isProcessAlive;
}
