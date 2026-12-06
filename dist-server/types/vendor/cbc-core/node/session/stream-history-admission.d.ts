import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { Session } from './session-protocol';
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
    private waiting?;
    private closed;
    private failure?;
    private readonly owner;
    private readonly execution;
    private readonly admitted;
    private readonly requestId;
    private readonly ownsResult;
    constructor(session: Session, result: HistoryStream, signal: AbortSignal);
    commit(rawItem: AgentInputItem): void;
    fail(error: unknown): void;
    close(): void;
    /** Wait for this physical run's queued tool-result tail, never for whole-run completion. */
    wait(): Promise<void>;
    private assertOwner;
}
/** Bind before consuming a stream; the physical signal also isolates same-session auxiliary runs. */
export declare function trackStreamHistoryAdmission(session: Session, result: HistoryStream, signal: AbortSignal): StreamHistoryAdmission;
/** First request / non-streaming calls have no stream-generated results to join. */
export declare function waitForStreamHistoryAdmission(session: Session, signal: AbortSignal | undefined): Promise<void>;
export {};
//# sourceMappingURL=stream-history-admission.d.ts.map