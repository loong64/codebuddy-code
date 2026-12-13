import { type Session } from '../../vendor/cbc-core/node/index.js';
export interface MidTurnContinuationOptions {
    /**
     * Set when evaluating a terminal `result` emitted by `AgentNames.COMPACT`
     * itself: manual `/compact` (`skipContinue: true`) has `isCompressing: true`
     * without `SESSION_META_COMPACT_EXPECTS_CONTINUE` and must be allowed to settle.
     */
    isCompactAgentResult?: boolean;
    /**
     * Set when evaluating an explicit terminal completion signal (`result`,
     * `interrupt_result`, `broadcastSessionEnd`, or `AGENT_ENDED -> IDLE`).
     * Passive `IDLE` observations (such as `/snapshot?idleOnly=1` during the
     * pre-launch handoff before `agentService.run` enters `PREPARING`) leave
     * this false so pre-launch `compactContinueInProgress` stays active.
     */
    terminalCompletion?: boolean;
}
/**
 * True only while compaction has interrupted/paused the turn and has NOT yet
 * finished the post-compact continue run.
 *
 * When `SESSION_META_COMPACT_CONTINUE_IN_PROGRESS` is set:
 * - On explicit terminal completion (`result` / `broadcastSessionEnd` /
 *   `AGENT_ENDED -> IDLE`), the continue run itself owns the turn's end → false.
 * - On a passive `IDLE` observation whose `lastTransition.event` is NOT
 *   `AGENT_ENDED` (the async handoff after `resetAgentStateToEnd` and before
 *   `agentService.run` emits `RUN_PREPARING`), the continue run has not even
 *   started yet → true.
 */
export declare function isSessionAwaitingCompactContinuation(session: Pick<Session, 'isCompressing' | 'meta'> & Partial<Pick<Session, 'runState'>> | undefined, options?: MidTurnContinuationOptions): boolean;
/**
 * 判断逻辑回合是否仍在中段续跑窗口内（即使底层 SessionRunStateMachine 短暂落入 IDLE）。
 *
 * 自动压缩等待续跑（主 run 被掐断 → COMPACTING → COMPACT_ENDED → sendContinueMessage 启动前）、
 * 错误恢复重试（retryInProgress）以及 Stop Hook 评估窗口都会让状态机短暂经过 IDLE，
 * 但同一逻辑回合尚未结束、很快还会继续输出。
 *
 * 后端多条状态面（JobStateReporter / AcpTeamBridge / AcpBroadcastService /
 * LocalSessionsController / acp-external-run-forward / agent-home-acp-forward）
 * 共用此单一判据，避免彼此口径漂移制造假完成态。
 */
export declare function isSessionMidTurnContinuation(session: (Pick<Session, 'isCompressing' | 'meta'> & Partial<Pick<Session, 'runState'>>) | undefined, options?: MidTurnContinuationOptions): boolean;
