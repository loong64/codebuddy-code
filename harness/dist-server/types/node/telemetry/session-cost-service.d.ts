/**
 * Session-level cost tracking for the whole conversation.
 *
 * The CLI does not price tokens locally: the reported cost is the `credit`
 * (积分) carried by the gateway in each model response's `usage.credit`, plus
 * credit-only settlement items for sub-agents / team members / generation
 * tools. Token counts are the reported billing tokens, never current context
 * occupancy or an estimate.
 *
 * This module derives a **whole-session** report from the persisted history on
 * demand — not a per-turn snapshot and not a live, process-global counter:
 *
 * - whole conversation: every settled model call in the session history counts,
 *   no matter which turn (requestId) it belongs to. Abandoned fork branches are
 *   deliberately included — those calls were really billed;
 * - per member: items already carry `providerData.agent`, stamped by
 *   `resolveMessageSpeakerLabel` (team member name / sub-agent preset / main
 *   agent name). `memberName` / `isTeamMember` refine the label when present;
 *   team members are bucketed by name, plain sub-agents by child session id so
 *   parallel same-preset agents (`Explore` × N) keep separate rows;
 * - durable & replay-safe: credits are read from persisted `rawUsage.credit`
 *   (model output + `model-usage` items) and `credit-usage` items, deduped by
 *   messageId / stageId with the same rules as `collectRequestCreditsFromHistory`.
 *
 * It is intentionally a pure function over history (plus a tiny CellJS service
 * wrapper for the slash command / result enrichment), so it cannot double-count
 * on replay, survives resume, and needs no lifecycle hooks.
 */
import { type Session, type SessionStore as ISessionStore } from '../../vendor/cbc-core/node/index.js';
import { roundCredit } from '../acp/usage-update-builder';
import { UNKNOWN_MODEL_LABEL } from './session-cost-labels';
/** Reported billing tokens for one member / the whole session. */
export interface SessionCostTokenUsage {
    inputTokens: number;
    outputTokens: number;
    cacheReadTokens: number;
    cacheWriteTokens: number;
}
/** Cost attributed to one conversation member (main agent, sub-agent, or teammate). */
export interface SessionMemberCost {
    /** Member label (team member name, sub-agent preset, or the main agent name). */
    name: string;
    /** True for an Agent Team teammate (formal member), false for main / plain sub-agent. */
    isTeamMember: boolean;
    /** Child session id when the member is a sub-agent; undefined for the main agent. */
    sessionId?: string;
    /** Reported credit (积分) consumed by this member. */
    credits: number;
    /** Whether at least one settled call for this member reported a credit value. */
    hasCredits: boolean;
    usage: SessionCostTokenUsage;
    /** Number of distinct settled model calls attributed to this member. */
    modelCalls: number;
    /** Models used by this member, deduplicated. */
    models: string[];
}
/** Whole-session cost report: per-member breakdown + conversation total. */
export interface SessionCostReport {
    version: 1;
    /** Scope is always the whole session, never a single turn. */
    scope: 'session';
    sessionId: string;
    members: SessionMemberCost[];
    total: {
        credits: number;
        hasCredits: boolean;
        usage: SessionCostTokenUsage;
        modelCalls: number;
    };
}
/** Read-only whole-session cost details shared by HTTP API, ACP RPC, and `/cost`. */
export interface SessionCostDetails {
    report: SessionCostReport;
    usageByModel: Record<string, SessionCostTokenUsage>;
    /** Whether the computation merged an in-memory live session or read only the persisted transcript. */
    source: 'live' | 'persisted';
}
/** Machine-readable key for stream-json `result._meta`. */
export declare const META_KEY_SESSION_COST = "codebuddy.ai/sessionCost";
export declare const SessionCostService: unique symbol;
export interface SessionCostService {
    /**
     * Compute the whole-session report. The source is the full persisted transcript
     * merged with the in-memory history: compact trims `session.history` in place and
     * a cold resume loads only the newest items, so memory alone loses older calls.
     */
    getReport(session: Session): Promise<SessionCostReport>;
    /** 只读统计指定轮次（requestId）内主代理与子代理的积分/Token 明细。 */
    getTurnReport?(session: Session, requestId: string): Promise<SessionCostReport>;
    /**
     * Compute the whole-session report and per-model breakdown for a live session
     * in one ledger load and history scan (read-only, zero history side effects).
     */
    getCostDetails(session: Session): Promise<SessionCostDetails>;
    /**
     * Compute the whole-session report and per-model breakdown directly from a
     * persisted transcript file without instantiating a Session object.
     */
    getCostDetailsFromFile(sessionId: string, transcriptPath: string): Promise<SessionCostDetails>;
    /**
     * Human-readable multi-line report for the `/cost` command.
     * `historyPath` binds the folded-member hint to the persisted transcript;
     * defaults to the resolved ledger transcript path when omitted.
     */
    formatSessionCost(session: Session, historyPath?: string): Promise<string>;
    /** Per-model billed tokens, same source as `getReport` (restart/resume stable). */
    getUsageByModel(session: Session): Promise<Record<string, SessionCostTokenUsage>>;
    /**
     * Compute both the formatted `/cost` report and per-model usage breakdown from a
     * single ledger load and history scan, using the same resolved transcript path.
     */
    getFormattedCostDetails(session: Session, historyPath?: string): Promise<{
        formattedReport: string;
        usageByModel: Record<string, SessionCostTokenUsage>;
    }>;
    /**
     * Collect all `credit-usage` stageIds already recorded in the session's full
     * ledger (persisted transcript + in-memory history), so resumed sub-agents do
     * not re-settle calls that were compacted out of `session.history`.
     */
    getSettledCreditStageIds?(session: Session): Promise<Set<string>>;
}
/**
 * Derive the whole-session cost report from a session's history.
 *
 * Credit sources (deduped exactly like `collectRequestCreditsFromHistory`):
 *   - output items / `model-usage` items: `providerData.rawUsage.credit`, keyed
 *     by `providerData.messageId` (a single call can be split across items);
 *   - `credit-usage` items: `providerData.credit`, keyed by `providerData.stageId`.
 * Token totals come from the same `rawUsage` object, so a replay never doubles
 * a call. The dedupe key is scoped by requestId so a call replayed in another
 * turn is not collapsed, while a split call within one turn is counted once.
 */
export declare function collectSessionCost(history: readonly unknown[], sessionId: string): SessionCostReport;
/**
 * 只统计某一轮（requestId）的积分与 Token。按 item.providerData 的 conversationRequestId / requestId
 * 过滤后再走同一套去重与成员归集，避免把整段会话或其它轮次的子代理消耗混进来。
 */
export declare function collectTurnCost(history: readonly unknown[], sessionId: string, requestId: string): SessionCostReport;
export { UNKNOWN_MODEL_LABEL };
/**
 * Per-model billed tokens from exactly the same facts as `collectSessionCost`
 * (same dedupe + normalization), so `/cost`'s "Usage by model" block and the
 * member breakdown can never disagree. Fallback snapshots carry no model, so
 * their tokens land in `unknown` — including them keeps the per-model sum equal
 * to the session total.
 *
 * Pure over history: unlike the process-local CostService counters, this
 * survives a restart / resume for the same transcript.
 */
export declare function collectUsageByModel(history: readonly unknown[]): Record<string, SessionCostTokenUsage>;
export { roundCredit };
/**
 * Human-readable whole-session report for `/cost`.
 * `historyPath` is the persisted transcript for `report.sessionId`; when members
 * are folded it anchors the "where to see the complete breakdown" hint.
 */
export declare function formatSessionCostReport(report: SessionCostReport, historyPath?: string): string;
/** Maximum number of per-transcript incremental caches kept in memory (LRU). */
export declare const MAX_CACHED_LEDGERS = 32;
/**
 * Persisted transcript first (it holds compacted-away and not-yet-resumed calls),
 * then live items that never reached disk (e.g. the latest settlement still being
 * written). Same-id copies are taken once; fact-level dedupe then collapses any
 * remaining split/replayed copies by (requestId, messageId/stageId).
 */
export declare function mergeLedgerHistory(persisted: readonly unknown[], persistedIds: ReadonlySet<string>, live: readonly unknown[]): unknown[];
export declare class SessionCostServiceImpl implements SessionCostService {
    protected readonly sessionStore?: ISessionStore;
    /** Incremental per-transcript LRU cache: each query reads only the bytes appended since the last one. */
    private readonly ledgers;
    private readonly ledgerReads;
    getReport(session: Session): Promise<SessionCostReport>;
    getTurnReport(session: Session, requestId: string): Promise<SessionCostReport>;
    getCostDetails(session: Session): Promise<SessionCostDetails>;
    getCostDetailsFromFile(sessionId: string, transcriptPath: string): Promise<SessionCostDetails>;
    formatSessionCost(session: Session, historyPath?: string): Promise<string>;
    getUsageByModel(session: Session): Promise<Record<string, SessionCostTokenUsage>>;
    getFormattedCostDetails(session: Session, historyPath?: string): Promise<{
        formattedReport: string;
        usageByModel: Record<string, SessionCostTokenUsage>;
    }>;
    getSettledCreditStageIds(session: Session): Promise<Set<string>>;
    protected loadLedgerHistory(session: Session, filePath?: string | undefined): Promise<unknown[]>;
    private ledgerFilePath;
    private touchLedger;
    private readLedgerSerialized;
    private readLedger;
}
