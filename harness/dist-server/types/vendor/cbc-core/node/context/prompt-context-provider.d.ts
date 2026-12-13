import { Logger } from '../../../../workspace/telemetry/lib/common/index.js';
import { PromptContext, PromptContextInitializer, PromptContextProvider } from './context-protocol';
export declare class PromptContextProviderImpl implements PromptContextProvider {
    protected readonly initializers: PromptContextInitializer[];
    protected readonly logger: Logger;
    private pendingPromise;
    get(): Promise<PromptContext>;
    private resolve;
}
