import { PromptManager } from '../../../../workspace/prompts/lib/common/index.js';
import { PromptContext, PromptContextProvider, PromptRenderer } from './context-protocol';
export declare class PromptRendererImpl implements PromptRenderer {
    protected readonly promptManager: PromptManager;
    protected readonly promptContextProvider: PromptContextProvider;
    render(template: string, context?: PromptContext): Promise<string>;
}
