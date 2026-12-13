import { Application, ApplicationLifecycle } from '@celljs/core';
import { Prompt, PromptEvaluator, PromptManager, PromptProvider, PromptRenderContext, PromptRenderer, PromptTemplate } from './prompt-protocol.js';
export declare class PromptManagerImpl implements PromptManager, ApplicationLifecycle<Application> {
    protected readonly promptProviders: PromptProvider[];
    protected readonly promptEvaluators: PromptEvaluator[];
    protected readonly promptRenderers: PromptRenderer[];
    private promptTemplateMap;
    initialize(): void;
    get(name: string, context?: PromptRenderContext): Promise<PromptTemplate | undefined>;
    render(template: string, context: PromptRenderContext): Promise<Prompt>;
    private doInitialize;
    private loadPrompts;
    private evaluatePromptTemplates;
    private getEvaluator;
    private getRenderer;
}
