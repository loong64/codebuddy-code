import type { Session } from '../../../../../vendor/cbc-core/node/index.js';
import { type AgentInputItem, type SessionGoalState } from '../../../../../vendor/cbc-shared/node/index.js';
import type { ActiveGoal } from './goal-protocol.js';
export type { SessionGoalState } from '../../../../../vendor/cbc-shared/node/index.js';
export interface SessionGoalUpdate {
    objective?: string;
    status?: 'active' | 'paused';
}
/** Bounded-store facts precede the ordinary window; newer resident appends win. */
export declare function goalHistory(session: {
    history?: unknown;
    meta?: Record<string, unknown>;
}): AgentInputItem[];
export declare function activeGoalState(sessionId: string, goal: ActiveGoal): SessionGoalState;
/** Execution meta is a cache; terminal and clear facts remain readable from the journal. */
export declare function readSessionGoalState(session: Pick<Session, 'id' | 'meta' | 'history'>): SessionGoalState | null;
export interface GoalStateMutationHost {
    maxObjectiveLength: number;
    scopeId(): string;
    tokens(): number;
    retire(goal: ActiveGoal): void;
    persist(item: AgentInputItem): Promise<void>;
    changed(): void;
}
/** Mutates the existing Goal owner. Run admission is deliberately left to the caller after its ACK. */
export declare function mutateSessionGoalState(session: Session, update: SessionGoalUpdate | null, host: GoalStateMutationHost): Promise<{
    goal: SessionGoalState | null;
    changed: boolean;
}>;
