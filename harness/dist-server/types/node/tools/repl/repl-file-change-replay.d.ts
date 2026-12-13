import type { AgentInputItem } from '../../../vendor/cbc-shared/node/index.js';
import { type JournalReadFile } from './repl-file-change-journal';
/** Replay committed file changes and the recorded inner tool cards without starting a runtime. */
export declare function replayReplFileChanges(source: AgentInputItem, sessionId: string, cwd: string, readFile: JournalReadFile, signal?: AbortSignal): AsyncGenerator<AgentInputItem>;
