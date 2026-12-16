import { AgentRunInterceptor, type AgentRunRequest, type Session } from '../../../vendor/cbc-core/node/index.js';
import type { AgentInputItem } from '../../../vendor/cbc-shared/node/index.js';
import { PromptManager } from '../../../workspace/prompts/lib/common/index.js';
import { MemoryManager } from '../../memory';
/**
 * Forget the sole prompt.context cache entry for a committed history boundary.
 * A pending hook may still settle, but it cannot publish after this removal.
 */
export declare function invalidateModsPromptContext(session: Session): void;
/** Routed context stays model-only. Never write it back through a reference shared with history. */
export declare function projectModsHostContext(request: AgentRunRequest): void;
/** Pure runtime projection. Only the current cache supplies model context; persisted copies are ignored. */
export declare function projectModsRuntimeContext(input: readonly AgentInputItem[], session: Session, agentName?: string): AgentInputItem[];
/** Whether this session has a valid live prompt.context cache, including a legal empty one. */
export declare function hasModsRuntimeContext(session: Session): boolean;
export declare class ModsPromptContextInterceptor implements AgentRunInterceptor {
    priority: number;
    protected readonly promptManager: PromptManager;
    protected readonly memoryManager: MemoryManager;
    intercept(request: AgentRunRequest): Promise<void>;
    /** Called by the formal Runner path when it bypasses AgentRun interceptors. */
    prepareRuntimeContext(input: readonly AgentInputItem[], session: Session): Promise<void>;
    private blocksFor;
    private loadBlocks;
}
