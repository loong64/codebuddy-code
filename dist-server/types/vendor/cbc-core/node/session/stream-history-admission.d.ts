import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { Session } from './session-protocol';
import { StreamLocalTranscript } from './stream-local-transcript';
interface HistoryStream {
    readonly newItems?: readonly {
        readonly rawItem: AgentInputItem;
    }[];
}
/** Acknowledges the existing stream consumer's writes; never writes or replays tool results. */
export declare class StreamHistoryAdmission {
    private readonly session;
    private readonly result;
    private readonly signal;
    readonly transcript: StreamLocalTranscript;
    private waiting?;
    private closed;
    private failure?;
    private readonly owner;
    private readonly execution;
    private readonly admitted;
    private readonly requestId;
    private readonly ownsResult;
    private closedEntry?;
    constructor(session: Session, result: HistoryStream, signal: AbortSignal);
    commit(rawItem: AgentInputItem): void;
    fail(error: unknown): void;
    /** A released history lock cannot authorize more items after this stream's first failure. */
    throwIfFailed(): void;
    close(): void;
    private hasUnadmittedTail;
    /** Wait for this physical run's queued tool-result tail, never for whole-run completion. */
    wait(): Promise<void>;
    private assertOwner;
}
/** Bind before consuming a stream; the physical signal also isolates same-session auxiliary runs. */
export declare function trackStreamHistoryAdmission(session: Session, result: HistoryStream, signal: AbortSignal): StreamHistoryAdmission;
export declare function streamTranscript(session: object, signal: AbortSignal | undefined): StreamLocalTranscript | undefined;
/** Compaction consumes durable history. Only a guarded, ordinary model request can overlap local I/O. */
export declare function waitForStreamHistoryAdmission(session: Session, signal: AbortSignal | undefined, mode?: 'durable' | 'model'): Promise<void>;
export {};
//# sourceMappingURL=stream-history-admission.d.ts.map