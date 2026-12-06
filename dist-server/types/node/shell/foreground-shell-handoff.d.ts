import { type Session } from '../../vendor/cbc-core/node/index.js';
import type { RunContext } from '../../vendor/cbc-shared/node/index.js';
import type { ShellExecutionHandle, ShellResult } from './shell-protocol';
export interface ForegroundShellHandoff {
    requested: Promise<void>;
    notifyBackgrounded(): void;
    onStarted(handle: Pick<ShellExecutionHandle, 'isAlive' | 'forbiddenProgram'>): void;
    dispose(): void;
}
export declare function createForegroundShellHandoff(context: RunContext<Session>, callId: string | undefined, background: () => boolean): ForegroundShellHandoff;
export declare function waitForForegroundShell(handle: ShellExecutionHandle, requested?: Promise<void>): Promise<{
    kind: 'completed';
    result: ShellResult;
} | {
    kind: 'backgrounded';
}>;
