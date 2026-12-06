import type { AgentInputItem } from '../../../vendor/cbc-shared/node/index.js';
import { type JournalReadFile } from './repl-file-change-journal';
/** PTC 附属日志回放不启动运行时；无引用的标准结果保持原路。 */
export declare function replayReplFileChanges(source: AgentInputItem, sessionId: string, cwd: string, readFile: JournalReadFile, signal?: AbortSignal): AsyncGenerator<AgentInputItem>;
