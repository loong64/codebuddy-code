import type { Logger } from '@genie/telemetry';
import type { Session, SessionHookManager, SessionManager } from '../session/session-protocol';
import { type CompactCandidate } from './compact-history-writer';
import { type CompactComputeInput, type CompactOutcome, type ContextCompactSummarizeOptions } from './context-protocol';
export declare function compactSignal(session: Session, callerSignal?: AbortSignal): AbortSignal | undefined;
export interface PreCompactHookDecision {
    instructions?: string;
    blocked?: {
        message: string;
    };
}
interface CompactHookDeps {
    sessionHookManager: SessionHookManager;
    logger: Logger;
}
export declare function compactHookTrigger(options: ContextCompactSummarizeOptions): CompactComputeInput['trigger'];
/** Run the classic PreCompact hooks once. Failures and timeouts fail open; cancellation does not. */
export declare function runClassicPreCompactHooks(session: Session, trigger: CompactComputeInput['trigger'], instructions: string | undefined, deps: CompactHookDeps, signal?: AbortSignal): Promise<PreCompactHookDecision>;
/** A veto lasts for the request it was made in; a new request asks the hooks again. */
export declare function recordCompactVeto(session: Session, requestId: string | undefined, outcome: Extract<CompactOutcome, {
    kind: 'skipped';
}>, deps: {
    logger: Logger;
    name: string;
}, trigger: CompactComputeInput['trigger']): void;
/**
 * Run the only mod fold, then persist its final result once.
 *
 * `preCompactHook` is a decision the strategy already obtained from the classic hooks
 * (only valid when no mod owns compaction); it is reused so the hooks run once.
 */
export declare function runComputeCommit(session: Session, options: ContextCompactSummarizeOptions, compute: (input: CompactComputeInput) => Promise<CompactCandidate | undefined>, deps: {
    sessionHookManager: SessionHookManager;
    sessionManager: SessionManager;
    logger: Logger;
    name: string;
}, signal?: AbortSignal | undefined, preCompactHook?: PreCompactHookDecision): Promise<CompactOutcome>;
export {};
//# sourceMappingURL=compact-compute-commit.d.ts.map