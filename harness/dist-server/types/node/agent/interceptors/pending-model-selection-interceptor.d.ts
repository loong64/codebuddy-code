import { AgentManager, AgentRunInterceptor, AgentRunInterceptorPriority, type AgentRunRequest, SessionManager } from '../../../vendor/cbc-core/node/index.js';
import { Logger } from '../../../workspace/telemetry/lib/common/index.js';
/**
 * Commits a model / effort chosen during a running turn onto the next admitted
 * user prompt, before History clones the run agent. The clone then snapshots
 * the committed id. Same-turn tool calls do not re-enter interceptors; the
 * runner preparation hook retargets those.
 */
export declare class PendingModelSelectionAgentRunInterceptor implements AgentRunInterceptor {
    priority: AgentRunInterceptorPriority;
    protected readonly sessionManager: SessionManager;
    protected readonly agentManager: AgentManager;
    protected readonly logger: Logger;
    intercept(request: AgentRunRequest): Promise<void>;
}
