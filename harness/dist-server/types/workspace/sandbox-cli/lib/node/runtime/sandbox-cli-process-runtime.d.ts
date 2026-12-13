import { type ChildProcess, type SpawnOptions } from 'node:child_process';
export type SandboxCliProcessState = 'idle' | 'starting' | 'running' | 'stopped';
export interface SandboxCliProcessStartOptions {
    command: string;
    args: string[];
    env: NodeJS.ProcessEnv;
    spawnOptions?: SpawnOptions;
}
export interface SandboxCliProcessStartupFailure {
    kind: 'error' | 'exit';
    error?: unknown;
    exitCode?: number | null;
    signal?: NodeJS.Signals | null;
}
export interface SandboxCliProcessExitEvent {
    exitCode: number | null;
    signal: NodeJS.Signals | null;
}
export interface SandboxCliProcessRuntimeOptions {
    startupGraceMs?: number;
    stopTimeoutMs?: number;
}
/**
 * Shared lifecycle for a host-owned sandbox-cli process.
 *
 * Host adapters provide product-specific spawn options and consume the
 * lifecycle callbacks for telemetry or containment bookkeeping.
 */
export declare class SandboxCliProcessRuntimeImpl {
    protected proc: ChildProcess | undefined;
    protected expectedClose: boolean;
    private startExitSignal;
    private state;
    private startPromise;
    private readonly startupGraceMs;
    private readonly stopTimeoutMs;
    constructor(options?: SandboxCliProcessRuntimeOptions);
    getProcessState(): SandboxCliProcessState;
    getProcess(): ChildProcess | undefined;
    isProcessRunning(): boolean;
    onStartExit(listener: (reason: Error) => void): () => void;
    startProcess(options: SandboxCliProcessStartOptions): Promise<void>;
    stopProcess(): Promise<void>;
    protected spawnCliProcess(command: string, args: string[], env: NodeJS.ProcessEnv, spawnOptions: SpawnOptions | undefined): ChildProcess;
    protected wait(ms: number): Promise<void>;
    protected onRuntimeProcessStartupFailure(_failure: SandboxCliProcessStartupFailure): void;
    protected onRuntimeProcessError(_error: unknown): void;
    protected onRuntimeProcessExit(_event: SandboxCliProcessExitEvent): void;
    private doStartProcess;
    private waitForProcessExit;
    private resetProcessState;
}
export { SandboxExecutionRuntime, type SandboxExecutionRuntimeOptions } from './sandbox-execution-runtime.js';
