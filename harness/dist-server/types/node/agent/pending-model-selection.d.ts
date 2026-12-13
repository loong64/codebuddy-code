import { type AgentManager, type Session, type SessionManager, SessionRunStateMachine } from '../../vendor/cbc-core/node/index.js';
import type { Agent } from '../../vendor/cbc-shared/node/index.js';
import type { Logger } from '../../workspace/telemetry/lib/common/index.js';
export declare class PendingModelUnavailableError extends Error {
    readonly modelId: string;
    constructor(modelId: string);
}
/**
 * The only admission rule for a user's model / effort choice: queue it while the
 * session's run is not idle, apply it at once otherwise. Every entry point (ACP
 * model and thought_level, the control-signal thoughtLevel, `/effort`, `/model`)
 * asks this, so they cannot disagree about whether a choice is pending.
 *
 * Production always binds the run state machine. A container without it is a
 * wiring error: it is logged, and the choice is applied at once, the same way at
 * every entry point (never silently, never differently per entry point).
 */
export declare function shouldQueueSelection(session: Session | undefined, logger?: {
    warn?(...args: unknown[]): void;
}, stateMachine?: Pick<SessionRunStateMachine, 'isIdle'>): boolean;
/**
 * - `none`: nothing was queued.
 * - `committed`: the queued model / effort now drive the session (and `agent`, when passed).
 * - `deferred`: newer choices kept landing while the catalog resolved. The newest
 *   one stays queued and the next boundary commits it. This is not a failure.
 *
 * The only failure is {@link PendingModelUnavailableError}; it leaves the queue
 * untouched so the caller decides whether to keep or drop the choice.
 */
export type PendingSelectionOutcome = 'none' | 'committed' | 'deferred';
/**
 * Apply the queued model and effort together, or leave both queued.
 *
 * Call this before the model id is frozen: `createRunScopedAgent` for a new
 * user prompt, or `agent.model` for the next model call of the main turn
 * already running. The request already on the wire is left alone.
 * Passing `agent` retargets an already snapshotted run clone. Omit it when the
 * clone has not been taken yet, so the cached agent is not mutated.
 */
export declare function applyPendingModelSelection(deps: {
    session: Session;
    sessionManager: SessionManager;
    agentManager: Pick<AgentManager, 'resolveModel'>;
    logger: Pick<Logger, 'info' | 'warn'>;
    agent?: Agent;
}): Promise<PendingSelectionOutcome>;
