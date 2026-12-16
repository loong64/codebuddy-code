import { type AgentInputItem } from '../../../cbc-shared/node/index.js';
import { ProductManager } from '../../../../workspace/product/lib/common/index.js';
import { Logger } from '../../../../workspace/telemetry/lib/common/index.js';
import { AgentManager } from '../agent/agent-protocol';
import { AgentRunSettings } from '../agent/agent-runtime-protocol';
import { SessionSensitiveProjectionHost } from './session-manager-host-protocol';
import { AgentInputItemProcessor, Session, SessionManager } from './session-protocol';
/** Freeze each new result's status before externalization, using the existing history writer as sole owner.
 * Parallel results keep their own snapshot instead of moving a hint off an already admitted sibling. */
export declare class ContextStatusHistoryAdmissionProcessor implements AgentInputItemProcessor {
    priority: number;
    protected readonly productManager: ProductManager;
    protected readonly agentManager: AgentManager;
    protected readonly sessionManager: SessionManager;
    protected readonly projection: SessionSensitiveProjectionHost;
    protected readonly settingsManager?: AgentRunSettings;
    protected readonly logger: Logger;
    process(item: AgentInputItem, session: Session): Promise<void>;
    /** Count only the current tool-result tail; never walk across a prior model response. */
    private trailingToolTokens;
}
