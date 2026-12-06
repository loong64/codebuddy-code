import { type Session } from '../../../vendor/cbc-core/node/index.js';
import type { AgentInputItem } from '../../../vendor/cbc-shared/node/index.js';
/** 实际回放读取器：只输出 view-only 工具卡，不改 session.history、不执行代码或工具。 */
export declare function expandPtcReplayItems(session: Session, history: readonly AgentInputItem[]): AsyncGenerator<AgentInputItem>;
