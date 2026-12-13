import type { ReplPresentationCall } from '../../../workspace/agent-client-protocol/lib/common/index.js';
import type { Session } from '../../../vendor/cbc-core/node/index.js';
import type { AgentInputItem } from '../../../vendor/cbc-shared/node/index.js';
/** display-only 使用 combineSubject，不写模型 history；TUI 保持原摘要布局。 */
export declare function createReplDisplayItem(containerToolCallId: string, call: ReplPresentationCall, initial: boolean, sourceProviderData?: Record<string, unknown>): AgentInputItem;
export declare function publishReplCall(session: Session, containerToolCallId: string, call: ReplPresentationCall, initial: boolean, sourceProviderData?: Record<string, unknown>): boolean;
