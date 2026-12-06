import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { Session } from '../session/session-protocol';
/** Keep strategy fixtures aligned with the history admission contract. */
export declare function appendStrategyTestHistory(session: Session, items: AgentInputItem[], process?: (item: AgentInputItem) => unknown): Promise<void>;
//# sourceMappingURL=compact-history-test-helper.d.ts.map