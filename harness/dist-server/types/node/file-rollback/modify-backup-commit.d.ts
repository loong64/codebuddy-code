import { type Session } from '../../vendor/cbc-core/node/index.js';
import type { CommitModifyBackupResponse } from '../../workspace/sandbox-cli/lib/node/center/sandbox-center-backup-client.js';
export declare function withBackupAccess<T>(sessionId: string, operation: () => Promise<T>): Promise<T>;
export interface CommitAttempt {
    sent?: boolean;
    response?: CommitModifyBackupResponse;
}
type Commit = (attempt: CommitAttempt) => Promise<void>;
export type ReleaseWrite = () => Promise<void>;
/** The Center has one mutable buffer per sandbox. Only admitted writes hold it across FinalStop. */
declare class ModifyBackupCycle {
    private readonly sessionId;
    private readonly uid?;
    private active?;
    private finalized?;
    private readonly queue;
    private flushing?;
    private closing;
    private detached;
    constructor(sessionId: string, uid?: string | undefined);
    retryClosedMapping(): Promise<void> | undefined;
    private takePending;
    private claim;
    private releaseIdle;
    get busy(): boolean;
    close(): Promise<void>;
    private barrier;
    waitForPrevious(owner: Session, signal?: AbortSignal): Promise<void>;
    admit(owner: Session, signal?: AbortSignal): Promise<ReleaseWrite>;
    finalize(requestId: string, commit: Commit, opened: boolean): Promise<void> | undefined;
    private flush;
    private drain;
}
export declare function modifyBackupCycle(owner: Session): ModifyBackupCycle;
export {};
