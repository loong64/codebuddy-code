import { type BackgroundTask, type Session } from '../../vendor/cbc-core/node/index.js';
import type { RunContext } from '../../vendor/cbc-shared/node/index.js';
import type { ToolResult } from '../tools/tool-protocol';
import type { AgentTask, AgentTaskExecutionResult } from './agent-task-protocol';
interface ForegroundAgentTaskHandoff {
    onStarted(): void;
    wait(execution: Promise<AgentTaskExecutionResult>): Promise<{
        kind: 'completed';
        result: AgentTaskExecutionResult;
    } | {
        kind: 'backgrounded';
        result: ToolResult;
    }>;
    dispose(): void;
}
export declare function createForegroundAgentTaskHandoff(task: AgentTask, context: RunContext<Session>, callId: string | undefined, canAdopt: () => boolean, notify: (completion: BackgroundTask) => void): ForegroundAgentTaskHandoff;
export {};
