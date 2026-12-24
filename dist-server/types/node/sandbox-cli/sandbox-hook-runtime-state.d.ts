export declare const SandboxHookRuntimeState: unique symbol;
/** 连续命中故障形态多少次后安排一次 Turn 收尾探测。 */
export declare const SANDBOX_HOOK_PROBE_THRESHOLD = 3;
export interface SandboxHookFailureEvidence {
    exitCode: number;
    stdoutBytes: number;
    stderrBytes: number;
}
/** 单个会话的探测/计数状态；多会话同进程并存时各自独立累计。 */
export interface SandboxHookSessionProbeState {
    failureStreak: number;
    probeScheduled: boolean;
    lastFailure?: SandboxHookFailureEvidence;
}
export interface SandboxHookRuntimeStateLike {
    isProbeScheduled(sessionId: string): boolean;
    failureStreakOf(sessionId: string): number;
    recordProcessExitForSession(summary: SandboxProcessExitSummary, sessionId: string): void;
    markProbeConsumedForSession(result: 'healthy' | 'unhealthy', sessionId: string): void;
    disableHealthCheck(sessionId: string): void;
}
export interface SandboxProcessExitSummary {
    exitCode: number;
    killed?: boolean;
    stdoutBytes: number;
    stderrBytes: number;
    decisionRecordCount: number;
}
export declare function isSandboxHookFailureExit(summary: Pick<SandboxProcessExitSummary, 'exitCode' | 'killed' | 'stdoutBytes' | 'stderrBytes' | 'decisionRecordCount'>): boolean;
export declare function applySandboxHookProcessExit(state: SandboxHookSessionProbeState, summary: SandboxProcessExitSummary, threshold?: number): void;
export declare class SandboxHookRuntimeStateImpl implements SandboxHookRuntimeStateLike {
    healthCheckDisabledSessions: Set<string>;
    private readonly probeStates;
    private probeStateOf;
    isProbeScheduled(sessionId: string): boolean;
    failureStreakOf(sessionId: string): number;
    recordProcessExitForSession(summary: SandboxProcessExitSummary, sessionId: string): void;
    markProbeConsumedForSession(_result: 'healthy' | 'unhealthy', sessionId: string): void;
    disableHealthCheck(sessionId: string): void;
}
