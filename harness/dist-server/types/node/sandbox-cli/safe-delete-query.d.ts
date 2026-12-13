import { DocumentBackupIpcServer } from '../documents/document-backup-ipc-server';
import { type SandboxCenterIpcClient as ISandboxCenterIpcClient } from '../sensitive-content/sandbox-center-ipc-client-protocol';
/** 复用宿主传输层；凭据仅授权删除候选核验，不授予文档或 Center 管理能力。 */
export declare class SafeDeleteQuery {
    protected readonly broker: DocumentBackupIpcServer;
    protected readonly center?: ISandboxCenterIpcClient;
    private readonly bindings;
    private registered;
    open(sessionId: string, tokenId: string | undefined, isCurrent: () => boolean): Promise<{
        env: Record<string, string>;
        close: () => void;
    } | undefined>;
    stop(): void;
    private query;
}
