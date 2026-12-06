import type { AgentInputItem, UserMessageItem } from '../../../cbc-shared/node/index.js';
import type { Session } from '../session/session-protocol';
export declare function visibleModsContextHistory(session: Session): AgentInputItem[];
/** The Mod runs outside the history lock. The accepted user row owns the eventual copy. */
export declare function stageModsPromptContext(prompt: UserMessageItem, reminder: string): void;
export declare function hasModsPromptContextCopy(item: AgentInputItem): boolean;
/** Called under the session write lock, after selecting the replacement branch, before saving the user. */
export declare function admitModsPromptContext(session: Session, item: AgentInputItem, emptyBranch: boolean): void;
/** Keep submitted text intact for hooks and replay. Render the copy before adjacent user rows merge. */
export declare function projectModsPromptContext(input: AgentInputItem[]): AgentInputItem[];
//# sourceMappingURL=mods-prompt-context.d.ts.map