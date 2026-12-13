import { type BackgroundTask, type Session } from '../../vendor/cbc-core/node/index.js';
import type { RunContext } from '../../vendor/cbc-shared/node/index.js';
import { type ForegroundShellHandoff } from '../shell/foreground-shell-handoff';
import type { ShellExecutionHandle, ShellOutputChunk, ShellResult } from '../shell/shell-protocol';
import { TruncateBuffer } from '../shell/truncate-buffer';
import type { ToolResult } from './tool-protocol';
interface PowerShellHandoffOwner {
    register(startTime: number, stdout: TruncateBuffer, stderr: TruncateBuffer, controller: AbortController): BackgroundTask;
    result(task: BackgroundTask, stdout: TruncateBuffer): ToolResult;
    complete(task: BackgroundTask, result: ShellResult): void;
}
export interface PowerShellForegroundExecution {
    signal: AbortSignal;
    handoff: Pick<ForegroundShellHandoff, 'requested'> & {
        onStarted(handle: ShellExecutionHandle): void;
    };
    onOutput(chunk: ShellOutputChunk): void;
    onTimeout(): boolean;
}
export declare function withForegroundPowerShellHandoff(context: RunContext<Session>, callId: string | undefined, owner: PowerShellHandoffOwner, execute: (options: PowerShellForegroundExecution) => Promise<ToolResult>): Promise<ToolResult>;
export declare function foregroundPowerShellTaskStatus(task: BackgroundTask, result: ShellResult): 'completed' | 'failed';
export {};
