import type { SandboxCliLifecycleRuntimeImpl } from './sandbox-cli-lifecycle-runtime.js';
export type SandboxStartupType = 'bootstrap' | 'restart';
export interface SandboxSessionReadyContext {
    sessionId: string;
    generation: number;
    reason: SandboxStartupType;
}
export type SandboxSessionReadyCallback = (context: SandboxSessionReadyContext) => Promise<void>;
/** Recovery owns runtime sequencing; the host supplies startup and product effects. */
export declare abstract class SandboxLifecycleRecovery<Options extends {
    sessionId: string;
    deadlineMs?: number;
}> {
    private static readonly ENSURE_READY_HARD_TIMEOUT_MS;
    private static readonly SESSION_READY_CALLBACK_TIMEOUT_MS;
    protected _startupStage: string;
    protected getStartedAtMs(): number | undefined;
    protected _ensureReadyPromise: Promise<void> | undefined;
    protected _lastReadyError: Error | undefined;
    protected _restartPromise: Promise<void> | undefined;
    protected _openedSessionId: string | undefined;
    protected _bootstrapOptions: Options | undefined;
    protected _readyGeneration: number;
    protected _isRestarting: boolean;
    private readonly _sessionReadyCallbacks;
    protected abstract readonly logger: {
        info?(message: string): void;
        warn?(message: string): void;
        error?(message: string): void;
    };
    protected abstract _getRuntime(): SandboxCliLifecycleRuntimeImpl;
    protected abstract _startAndConnect(): Promise<void>;
    protected abstract onStartupBegin(): void;
    protected abstract onStartupSuccess(type: SandboxStartupType, startedAt: number): void;
    protected abstract onStartupFailure(error: unknown, timedOut: boolean, type: SandboxStartupType, startedAt: number): void;
    protected abstract onPingFailure(error: unknown): void;
    protected abstract onRestartFailure(error: unknown): void;
    ensureReady(options: Options): Promise<void>;
    waitReady(): Promise<void>;
    ensureAlive(): Promise<void>;
    getOpenedSessionId(): string | undefined;
    getReadyGeneration(): number;
    stop(): Promise<void>;
    onSessionReady(callback: SandboxSessionReadyCallback): () => void;
    protected _fireSessionReadyCallbacks(reason: SandboxSessionReadyContext['reason']): Promise<void>;
    private _cleanupAfterTimeout;
    private _tearDownInflight;
    private _restart;
}
