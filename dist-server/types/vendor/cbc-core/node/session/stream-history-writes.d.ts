import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
/** Let already-buffered SDK events join the next group at the current microtask checkpoint.
 * Like uncorking a Node writable on nextTick, this also flushes if the producer pauses. */
export declare function streamCallBatchStart(items: AgentInputItem[], ready: Promise<void>, previousWrite: Promise<void>): Promise<void>;
/** Seal before processing any item; a group shares the store's atomic append. */
export declare function sealStreamCallBatch(items: AgentInputItem[]): boolean;
/** Writes through the existing ordered history queue. Tool results retain individual admissions. */
export declare class StreamHistoryWrites {
    private readonly append;
    private readonly currentLock;
    private readonly canPrepareResult;
    private readonly failed;
    private readonly pending;
    private calls?;
    hasPendingCalls: boolean;
    constructor(append: (items: AgentInputItem[]) => Promise<void>, currentLock: () => Promise<void> | undefined, canPrepareResult: (item: AgentInputItem) => boolean, failed: (error: unknown) => void);
    write(item: AgentInputItem, parallelCall: boolean, lastInResponse: boolean, committed: () => void): Promise<void>;
    private appendCall;
    drain(): Promise<void>;
}
//# sourceMappingURL=stream-history-writes.d.ts.map