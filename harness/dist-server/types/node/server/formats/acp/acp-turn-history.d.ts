import { type Session } from '../../../../vendor/cbc-core/node/index.js';
import type { AgentInputItem } from '../../../../vendor/cbc-shared/node/index.js';
export declare const MAX_ACP_TURN_HISTORY_ITEMS = 20000;
export interface SessionTurnBoundary {
    after?: string;
    before?: string;
}
export interface SessionTurnSelection {
    /**
     * Conversation items through the selected boundary. Canonical terminal
     * commits are retained; unrelated product custom items stay excluded.
     */
    history: AgentInputItem[];
    /** The item to which the next user message should attach. */
    headMessageId: string | undefined;
}
export declare class SessionTurnHistoryError extends Error {
    readonly code: 'invalid_boundary' | 'invalid_history' | 'invalid_replay' | 'cursor_not_found';
    readonly cursor?: string | undefined;
    constructor(code: 'invalid_boundary' | 'invalid_history' | 'invalid_replay' | 'cursor_not_found', message: string, cursor?: string | undefined);
}
/** Select the active conversation, terminal commits and failed-response usage. */
export declare function resolveAcpTerminalStateHistory(session: Pick<Session, 'conversationReverted' | 'hasCompactedHistory' | 'history' | 'lastMessageId'>, recoverLegacySelfParentCompact?: boolean): AgentInputItem[];
export declare function resolveSessionTurnHistory(session: Pick<Session, 'conversationReverted' | 'hasCompactedHistory' | 'history' | 'lastMessageId'>): AgentInputItem[];
interface SessionTurnEntry {
    cursor: string;
    index: number;
    requestId?: string;
}
type SessionTurnPurpose = 'boundary' | 'replay' | 'window';
export interface SessionTurnEntries {
    hasLeadingSteer: boolean;
    turns: SessionTurnEntry[];
}
export declare function getSessionTurnEntries(history: readonly AgentInputItem[]): SessionTurnEntry[];
export declare function getSessionReplayTurnEntries(history: readonly AgentInputItem[], purpose: Exclude<SessionTurnPurpose, 'boundary'>): SessionTurnEntries;
/** Fork cuts at independent prompts, including cron prompts represented by ACP timeline events. */
export declare function getSessionForkTurnEntries(history: readonly AgentInputItem[]): SessionTurnEntry[];
/** Canonical, client-visible root user message IDs used by ACP turn cursors. */
export declare function getCanonicalSessionTurnCursors(history: readonly AgentInputItem[]): string[];
/** A legacy request ID may have first been persisted on a reply within the turn. */
export declare function resolveForkCursor(history: readonly AgentInputItem[], messageId?: string, requestId?: string): string | undefined;
export declare function requireTurnIndex(turns: readonly {
    cursor: string;
    index: number;
}[], cursor: string): number;
/** Recover the replay anchors before the first canonical root in a bounded history. */
export declare function getLeadingLegacySessionReplayEntries(history: readonly AgentInputItem[], endItemExclusive: number): Array<{
    cursor: string;
    index: number;
}>;
/** Resume old replay bookmarks at the exact item where the previous page started. */
export declare function requireSessionReplayBeforeIndex(history: readonly AgentInputItem[], turns: readonly {
    cursor: string;
    index: number;
}[], cursor: string): number;
export declare function selectSessionTurnBoundary(history: readonly AgentInputItem[], boundary?: SessionTurnBoundary): SessionTurnSelection;
/** Select durable history through a Fork turn without changing replay or rewind cursors. */
export declare function selectSessionForkTurnBoundary(history: readonly AgentInputItem[], boundary?: SessionTurnBoundary): SessionTurnSelection;
export {};
