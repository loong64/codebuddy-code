import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
/** Same persisted aliases and trace-id exclusion as the Conversation Engine history projector. */
export declare function readForkRequestId(item: AgentInputItem): string | undefined;
export declare function isLegacyQueueSteerItem(item: AgentInputItem): boolean;
/** Explicit new requests also include scheduled prompts hidden from normal user-message replay. */
export declare function isExplicitForkTurnStart(item: AgentInputItem): boolean;
/** A user row can precede assignment of its turn id; resolve it from that turn's output. */
export declare function resolveSessionForkTurns(history: readonly AgentInputItem[]): Array<{
    user: AgentInputItem;
    requestId: string;
}>;
//# sourceMappingURL=session-fork-turns.d.ts.map