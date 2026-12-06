import type { SessionPluginOptionsFact } from './session-plugin-options';
import { type Lane, type LanePointer, type SessionKey, type SessionStore, type SessionStoreEntry, type SessionSummaryEntry } from './session-store-contract';
import { type TranscriptLine } from './transcript-branch';
export interface LocalJsonlSessionStoreOptions {
    /** Transcript root selected by the host. */
    storageRoot: string;
    /**
     * Injected by the kernel store so every transcript write shares one lock
     * domain (and storage-dir bootstrap). Standalone default: a per-file
     * promise-chain lock.
     */
    withFileLock?: <T>(filePath: string, operation: () => Promise<T>) => Promise<T>;
    withReadLock?: <T>(filePath: string, operation: () => Promise<T>) => Promise<T>;
    /**
     * Injected transcript line writer (kernel: the audited write with
     * partial-batch rollback; the key carries audit context). Standalone
     * default: a single appendFile.
     */
    writeLines?: (filePath: string, lines: string[], key: SessionKey) => Promise<void>;
    /**
     * Contract semantics (default true): a chain entry whose payload omits
     * parentId gets the current tip assigned by storage, an explicit
     * parentId: null re-anchors a segment root (stored as absence), and a
     * string parentId is validated against the tip (fail-loud). The kernel
     * embedding sets false — its linkage processor has already assigned
     * parentId (absence there MEANS segment root), so storage only advances
     * the tip and never touches or validates the payload.
     */
    assignParentIds?: boolean;
    /**
     * Contract semantics (default true): a redelivered uuid is absorbed,
     * which requires the per-key uuid index (one full-file read on the first
     * touch of a key). The kernel embedding sets false — the kernel never
     * redelivers, so its append path skips the index and the cold read.
     */
    absorbRedeliveries?: boolean;
}
export interface LocalJsonlWindow {
    readonly entries: SessionStoreEntry[];
    /** The file was larger than the window: `entries` is its newest part (plus head `session-meta` facts). */
    readonly truncated: boolean;
    readonly totalBytes: number;
    readonly loadedBytes: number;
}
export declare class LocalJsonlSessionStore implements SessionStore {
    private readonly storageRoot;
    private readonly injectedLock?;
    private readonly injectedReadLock?;
    private readonly writeLines?;
    private readonly assignParentIds;
    private readonly absorbRedeliveries;
    private writeLocks;
    /** Lazy per-key state: known uuids (append idempotency) and the main tip. */
    private uuids;
    private tips;
    private readonly laneOverrides;
    private readonly readViews;
    invalidateReadView(key?: SessionKey): void;
    appendReplacement(key: SessionKey, entries: SessionStoreEntry[], expectedTip: string | null, signal?: AbortSignal): Promise<void>;
    constructor(options: LocalJsonlSessionStoreOptions);
    private keyToString;
    private filePathFor;
    /**
     * Resolve only the caller-admitted local aliases. Prefer equivalent or monotonically
     * extended histories; if both histories diverged, resume the most recently written one.
     */
    findRootProjectKey(sessionId: string, projectKeys: ReadonlySet<string>): Promise<string | undefined>;
    private findStableRootProjectKey;
    private selectRootHistory;
    private selectNewestRootHistory;
    private findNewestRootProjectKey;
    private compareRootHistories;
    private assertRootHistoryUnchanged;
    private withFileLock;
    private withReadLock;
    private withLocalLock;
    private readLines;
    private fileVersion;
    private isRecoveryFact;
    private ensureReadView;
    private advanceReadView;
    private readPositionedRecords;
    private appendLines;
    /** Load per-key state (uuid set + heuristic tip) from disk, once per key. */
    private ensureKeyState;
    create(key: SessionKey): Promise<void>;
    createWithPluginOptions(key: SessionKey, fact: SessionPluginOptionsFact, signal?: AbortSignal): Promise<void>;
    append(key: SessionKey, entries: SessionStoreEntry[]): Promise<void>;
    load(key: SessionKey, opts?: {
        last?: number;
        signal?: AbortSignal;
    }): Promise<SessionStoreEntry[] | null>;
    /** Read replay identities without retaining transcript bodies or changing branch selection. */
    loadRequestIdentity(key: SessionKey, signal?: AbortSignal): Promise<SessionStoreEntry[] | null>;
    /** Goal facts are session-wide, including facts outside the replay window. */
    loadGoalFacts(key: SessionKey, signal?: AbortSignal): Promise<TranscriptLine[] | null>;
    /** Read only the durable facts needed by runtime hydration and request recovery. */
    loadRecoveryFacts(key: SessionKey): Promise<SessionStoreEntry[] | null>;
    /**
     * Byte-bounded read for hosts that only need the recent part of a transcript (cold resume).
     *
     * A file larger than `maxBytes` is read from the tail: the newest `maxBytes` bytes, starting at a line
     * boundary, plus the `session-meta` facts at the head of the file that the tail may no longer
     * carry (main agent, goal). A file that fits is read exactly like `load`.
     */
    loadWindow(key: SessionKey, opts: {
        maxBytes: number;
    }): Promise<LocalJsonlWindow | null>;
    /** Backfill a window occupied by abandoned rows. Only materialize rows within the caller's byte budget. */
    private readTailAcrossBatches;
    private readBuffer;
    /** Decode `[position, position + length)`, keeping complete lines only (a cut at either edge is dropped). */
    private readLinesAt;
    listSessions(projectKey: string): Promise<Array<{
        sessionId: string;
        mtime: number;
    }>>;
    listSessionSummaries(projectKey: string): Promise<SessionSummaryEntry[]>;
    delete(key: SessionKey): Promise<void>;
    listSubkeys(key: {
        projectKey: string;
        sessionId: string;
    }): Promise<string[]>;
    listLanes(key: SessionKey): Promise<LanePointer[]>;
    getLane(key: SessionKey, lane?: Lane): Promise<string | null>;
    moveLane(key: SessionKey, lane: Lane, to: string | null): Promise<void>;
    appendFactAndMoveLane(key: SessionKey, entries: SessionStoreEntry[], lane: Lane, to: string | null): Promise<void>;
    loadLane(key: SessionKey, lane?: Lane): Promise<SessionStoreEntry[]>;
    private loadLaneLocked;
}
//# sourceMappingURL=local-jsonl-session-store.d.ts.map