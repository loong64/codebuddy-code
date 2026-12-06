import type { Session } from '../session/session-protocol';
type StepSequenceSession = Pick<Session, 'id' | 'history' | 'agentPurpose' | 'modelStepSeq'>;
/** Latest step of the Session's agent loop, restored from persisted history after resume. */
export declare function currentModelStepSeq(session: StepSequenceSession): number;
/**
 * Step number for the model call in the current async chain. Agent-loop calls
 * advance the counter; auxiliary calls reuse the latest step. The counter never
 * resets across runs, compaction continuations or teammate wake-ups.
 */
export declare function allocateModelStepSeq(session: StepSequenceSession): number;
export interface RequestModelAttribution {
    id: string;
    name: string;
}
/** Record a commit made before the next model call allocates its step. Only the pending-selection commit calls this. */
export declare function recordModelSelectionEpoch(session: StepSequenceSession, model: {
    id: string;
    name?: string;
}): void;
/**
 * The request model of the response at `stepSeq`. Only commits made after the
 * consumer's run started count: earlier ones are already in `fallback`, the
 * model snapshotted when the run started.
 */
export declare function requestModelForStep(session: object, stepSeq: unknown, runStartStep: number, fallback: RequestModelAttribution): RequestModelAttribution;
export {};
//# sourceMappingURL=model-step-sequence.d.ts.map