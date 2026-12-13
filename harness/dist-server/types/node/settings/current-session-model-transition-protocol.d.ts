import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { ReasoningEffortLevel } from '../../vendor/cbc-shared/node/index.js';
export declare const CurrentSessionModelTransition: unique symbol;
export type CurrentSessionModelScope = 'global' | 'session';
export type CurrentSessionModelTransitionResult = {
    status: 'applied';
    compacted: boolean;
    message: string;
} | {
    status: 'applied_with_persistence_warning';
    compacted: boolean;
    message: string;
} | {
    status: 'pending';
    compacted: false;
    message: string;
} | {
    status: 'rejected';
    reason: 'busy' | 'too_small' | 'stale' | 'prepare_failed';
    message: string;
};
export interface CurrentSessionModelTransition {
    transition(input: {
        session: Session;
        targetModelId: string;
        scope: CurrentSessionModelScope;
        /**
         * Optional effort to apply in the same transaction as the model choice.
         * This is internal UI state, not a `/effort` command invocation.
         */
        targetReasoningEffort?: ReasoningEffortLevel;
        /**
         * Optional context window tier (tokens) to apply in the same transaction
         * as the model choice (e.g. from `/model` Space-key tier cycling).
         */
        targetContextWindow?: number;
    }): Promise<CurrentSessionModelTransitionResult>;
}
