import type { SandboxCliClient } from './sandbox-cli-client.js';
export interface SandboxExecutionRuntimeOptions<Result> {
    client: Pick<SandboxCliClient, 'sendRequest'>;
    sessionId: string;
    processId: string;
    onKillAckTimeout(signal: NodeJS.Signals): void;
    /** The kill request could not be delivered (e.g. client not connected). */
    onKillError?(signal: NodeJS.Signals, error: unknown): void;
    createFallback(signal: NodeJS.Signals): Result;
}
/** A wait fallback releases callers; only a real exit retires the execution. */
export declare class SandboxExecutionRuntime<Result> {
    private readonly options;
    exited: boolean;
    interrupted: boolean;
    killSignal: NodeJS.Signals | null;
    private result;
    private fallback;
    private waitResolved;
    private resolveWait;
    private readonly exitPromise;
    private timeoutTimer;
    private killWaitTimer;
    private killPromise;
    private disposalState?;
    private readonly sendRequest;
    constructor(options: SandboxExecutionRuntimeOptions<Result>);
    start(abortSignal?: AbortSignal, timeout?: number, onTimeout?: () => boolean | undefined): void;
    kill(signal?: NodeJS.Signals): Promise<void>;
    wait(): Promise<Result>;
    beginExit(): boolean;
    completeExit(result: Result, onExit: () => void): void;
    dispose(): void;
    private clearTimers;
    private completeWait;
}
