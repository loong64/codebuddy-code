import { Deferred } from '@celljs/core';
import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
/** Two receipts for one write on the existing session history queue. Only the local JSONL store
 * can release the first, after it owns an immutable, approved snapshot and has reserved the file. */
export declare class ToolHistoryWrite {
    readonly stream: StreamLocalTranscript;
    readonly step: object;
    private readonly capacity?;
    readonly accepted: Deferred<void>;
    constructor(stream: StreamLocalTranscript, step: object, capacity?: Promise<void> | undefined);
    startAfter(previous: Promise<void>): Promise<void>;
    ordered(task: Promise<void>, previous: Promise<void>): Promise<void>;
    bind(lock: Promise<void>): void;
}
export declare function toolHistoryWrite(items: AgentInputItem[]): ToolHistoryWrite | undefined;
export declare class StreamLocalTranscript {
    private readonly fail;
    pending?: Promise<void>;
    private readonly outstanding;
    constructor(fail: (error: unknown) => void);
    append(items: AgentInputItem[], step: object | undefined, write: () => Promise<void>): Promise<void>;
    modelLock(lock: Promise<void>): Promise<void>;
}
//# sourceMappingURL=stream-local-transcript.d.ts.map