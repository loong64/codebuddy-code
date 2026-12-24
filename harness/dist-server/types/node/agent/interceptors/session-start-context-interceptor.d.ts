import { AgentRunInterceptor, AgentRunInterceptorPriority, type AgentRunRequest } from '../../../vendor/cbc-core/node/index.js';
import { Logger } from '../../../workspace/telemetry/lib/common/index.js';
/** Default budget (ms) for waiting on SessionStart hooks before a user turn proceeds fail-open. */
export declare const DEFAULT_SESSION_START_JOIN_TIMEOUT_MS = 2500;
export declare const SESSION_START_JOIN_TIMEOUT_ENV = "CODEBUDDY_SESSION_START_JOIN_TIMEOUT_MS";
/**
 * Resolves the SessionStart join timeout budget in milliseconds from env or default.
 */
export declare function resolveSessionStartJoinTimeoutMs(envValue?: string | undefined): number;
/**
 * Waits for pending `SessionStart` hooks and attaches `sessionStartContext` onto the
 * admitted user message batch BEFORE `History(1400)` persists it to JSONL.
 *
 * Why this runs pre-History instead of in `SystemReminderAgentRunInterceptor(1200)`:
 * - Persisting the `<system-reminder data-role="hook" data-hook-event="SessionStart">`
 *   block with the turn ensures cold resume reads back the exact same Turn 1 prefix,
 *   preserving both the hook context and provider prompt cache.
 * - Driving wait + injection from pending `hookContexts` state (rather than
 *   `options.continue`) covers all session entry paths: fresh startup, ACP
 *   `session/load` & `session/resume`, CLI `--resume <id>`, `/resume`, `/compact`,
 *   and late hook completion after a first-turn join timeout.
 * - Never mutates already-persisted history items; deduplicates strictly against
 *   the latest visible `data-hook-event="SessionStart"` block in active model
 *   history (after `/clear`, refusal filtering, and compaction) so static
 *   `startup|resume` hooks avoid redundant token cost without cross-talk from
 *   `UserPromptSubmit` or `UserPromptExpansion` blocks.
 */
export declare class SessionStartContextAgentRunInterceptor implements AgentRunInterceptor {
    priority: AgentRunInterceptorPriority;
    protected sessionStartJoinTimeoutMs?: number;
    private readonly awaitedSessionStartPromises;
    protected readonly logger: Logger;
    intercept(request: AgentRunRequest): Promise<void>;
    private isRealUserTurn;
    private awaitSessionStartReady;
    private applyPromptAttachment;
    /** The reminder text exactly as `MessageUtils.addSystemReminder` stores it (after boundary neutralization). */
    private storedReminderText;
    /**
     * Returns the most recent `SessionStart` hook block in the part of history the
     * model will actually see this turn (matching `HistoryAgentRunInterceptor`:
     * active branch -> `/clear` separator -> refused-turn filter -> compaction).
     * Scoped strictly to `data-hook-event="SessionStart"` so `UserPromptSubmit` or
     * `UserPromptExpansion` blocks sharing `data-role="hook"` never interfere.
     */
    private latestVisibleSessionStartContext;
}
