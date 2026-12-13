import { AgentRunInterceptor, type AgentRunRequest } from '../../../vendor/cbc-core/node/index.js';
import { PromptManager } from '../../../workspace/prompts/lib/common/index.js';
import { MemoryManager } from '../../memory';
/** Routed context stays model-only. Never write it back through a reference shared with history. */
export declare function projectModsHostContext(request: AgentRunRequest): void;
export declare class ModsPromptContextInterceptor implements AgentRunInterceptor {
    priority: number;
    protected readonly promptManager: PromptManager;
    protected readonly memoryManager: MemoryManager;
    private readonly contexts;
    intercept(request: AgentRunRequest): Promise<void>;
    private loadBlocks;
}
