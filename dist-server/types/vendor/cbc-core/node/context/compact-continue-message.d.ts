import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { Session } from '../session/session-protocol';
import { type PromptRenderer } from './context-protocol';
/** Build the localized internal continuation without changing subagent event ownership. */
export declare function createCompactContinueMessage(session: Pick<Session, 'id' | 'storeId' | 'originalUserIntent' | 'meta'>, renderer: PromptRenderer): Promise<AgentInputItem>;
//# sourceMappingURL=compact-continue-message.d.ts.map