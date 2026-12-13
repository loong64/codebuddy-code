import { type SessionKey, type SessionPluginOptions, type TranscriptStore as SessionStore } from '../../vendor/cbc-core/node/index.js';
import type { AgentInputItem } from '../../vendor/cbc-shared/node/index.js';
import type { StoredSubagentIdentity } from '../agent-task/stored-subagent-calls';
export interface ReadSessionOptions {
    /** Admitted physical workspace for a local root resume. The request cwd may be a drive alias. */
    canonicalWorkspaceCwd?: string;
    /** When provided, an optional Goal projection failure leaves the transcript readable. */
    onGoalReadError?: (error: unknown) => void;
    /** Workspace used to locate the transcript. Defaults to process.cwd(). */
    cwd?: string;
    /** Explicit store namespace; otherwise derived from the canonical cwd. */
    projectKey?: string;
    /** Defaults to the existing local JSONL store, independent of start(). */
    sessionStore?: SessionStore;
    /** Enumerate direct child transcripts through the store, without loading their messages. */
    includeSubagents?: boolean;
    /** Look up the parent for a standalone child read. Tree readers already have its active transcript. */
    readSubagentParent?: boolean;
    /**
     * Read at most this many bytes from the end of a local transcript (cold resume only needs the recent
     * part). A larger file is returned as its newest part and reported in `SessionSnapshot.historyWindow`
     * instead of being decoded whole, which exhausts the heap and the V8 string limit. Ignored by custom stores.
     */
    maxHistoryBytes?: number;
    /**
     * Read the window ending at this byte offset instead of at the end of the file. Used to page a
     * transcript backwards: the root resume reads the newest window, then earlier windows on demand.
     */
    historyWindowEndBytes?: number;
    signal?: AbortSignal;
}
/** Durable Agent items, including message identities and conversation facts. */
export interface SessionSnapshot {
    /** Original local transcript namespace when the admitted workspace has multiple spellings. */
    localProjectKey?: string;
    /** Persisted standing Agent, independent of current Product defaults. */
    mainAgent?: string;
    sessionId: string;
    cwd: string;
    history: AgentInputItem[];
    /** Effective non-sensitive options fixed when the session was created. */
    pluginOptions?: SessionPluginOptions;
    /** Present when `ReadSessionOptions.maxHistoryBytes` cut the transcript: `history` is only its newest part. */
    historyWindow?: {
        totalBytes: number;
        loadedBytes: number;
        /** Byte offset of the window's first line; `> 0` means earlier transcript lines exist. */
        startBytes?: number;
    };
    /** Session-scoped journal projection, independent of the selected conversation lane. */
    goalState?: import('../../vendor/cbc-shared/node/index.js').SessionGoalState | null;
    goalStateUnavailable?: true;
    /** Display identity and invocation anchor proven by the stored transcripts. */
    subagentIdentity?: StoredSubagentIdentity;
    /** Store-owned locators. Pass a key to readSession to read that child lazily. */
    subagents?: Array<{
        sessionId: string;
        key: SessionKey;
    }>;
}
export declare function readStoredSessionGoal(sessionId: string, options: ReadSessionOptions): Promise<import("../../vendor/cbc-shared/node/index.js").SessionGoalState | null>;
/** Root input receipts survive rewinds and resume windows for as long as the journal retains the input. */
export declare function readPromptReceipts(sessionId: string, options?: ReadSessionOptions): Promise<Array<{
    digest: string;
    messageId: string;
    requestId: string;
}>>;
/** Read a durable conversation without starting or resuming an Agent runtime. */
export declare function readSession(session: string | SessionKey, options?: ReadSessionOptions): Promise<SessionSnapshot | null>;
export declare function readSessionRequestIds(sessionId: string, options?: ReadSessionOptions, localSessionStore?: SessionStore): Promise<Set<string> | null>;
