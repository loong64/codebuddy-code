import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { Logger } from '@genie/telemetry';
import type { AgentManager, AgentService } from '../agent/agent-protocol';
import type { Session, SessionManager } from '../session/session-protocol';
import type { SessionRunStateMachine } from '../session/session-run-state-machine-protocol';
import { type PromptRenderer } from './context-protocol';
interface CompactContinuationServices {
    agentService: AgentService;
    agentManager: AgentManager;
    sessionManager: SessionManager;
    stateMachine: SessionRunStateMachine;
    promptRenderer: PromptRenderer;
    logger: Logger;
    resetAgentStateToEnd(session: Session, message: string, level?: 'info' | 'warn'): void;
}
/** Resume the compacted request, or hand off when a newer physical run has already taken over. */
export declare function sendCompactContinueMessage(services: CompactContinuationServices, session: Session, preCompactAgentName?: string, overrideInput?: AgentInputItem[], signal?: AbortSignal): Promise<boolean>;
export {};
//# sourceMappingURL=compact-continuation.d.ts.map