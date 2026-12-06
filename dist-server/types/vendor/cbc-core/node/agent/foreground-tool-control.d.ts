import type { RunContext } from '../../../cbc-shared/node/index.js';
import type { Session } from '../session/session-protocol';
/** Supplied by the owner of the original execution, after its hooks and approval. */
export interface ForegroundToolControl {
    canBackground(): boolean;
    /** Adopts the same execution and detaches foreground cancellation; false/throw must leave it foreground. */
    background(): boolean;
}
/** Observed progress, not an atomic batch transaction or an input admission result. */
export interface ForegroundToolHandoffResult {
    kind: 'backgrounded' | 'unavailable' | 'stale' | 'failed';
    callIds: readonly string[];
}
/** Tracks SDK dispatch, including calls still waiting for hooks or approval. */
export declare function beginForegroundToolCall(runContext: RunContext<Session>, callId: string): void;
/** Retires a call without producing or rewriting its SDK result. */
export declare function finishForegroundToolCall(runContext: RunContext<Session>, callId: string): void;
/** Revokes only this physical run, including stale end events and cancellation. */
export declare function releaseForegroundToolControls(runContext: RunContext<Session>): void;
/** Registers an adapter for a dispatched call; the disposer is registration-specific. */
export declare function registerForegroundToolControl(runContext: RunContext<Session>, callId: string, control: ForegroundToolControl): () => void;
/** Tries registered owners conservatively; a failed attempt retains successful call IDs. */
export declare function backgroundForegroundToolCalls(runContext: RunContext<Session>): ForegroundToolHandoffResult;
//# sourceMappingURL=foreground-tool-control.d.ts.map