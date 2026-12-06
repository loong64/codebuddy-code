import type { AgentInputItem, NonStreamRunOptions } from '../../../cbc-shared/node/index.js';
import type { ModelResponse } from '@openai/agents-core';
type ErrorHandlers = NonNullable<NonStreamRunOptions<unknown>['errorHandlers']>;
interface ContentFilteredToolResponse {
    finishReason: 'content_filter' | 'content-filter';
    providerRefusal: boolean;
}
interface ResponseResult {
    rawResponses?: {
        output: {
            providerData?: Record<string, unknown>;
        }[];
    }[];
}
export declare function createContentFilteredToolResponse(finishReason: ContentFilteredToolResponse['finishReason'], refusal: string): ModelResponse['output'];
export declare function getContentFilteredToolResponse(result: ResponseResult): ContentFilteredToolResponse | undefined;
export declare function isContentFilteredToolRefusal(error: unknown): boolean;
export declare function isProviderRefusalResult(result: {
    rawResponses: {
        output: AgentInputItem[];
    }[];
}): boolean;
export declare function withProviderRefusalHandling<const Options extends object>(options: Options): Options & {
    errorHandlers: ErrorHandlers;
};
export declare function projectProviderRefusalMessage(item: AgentInputItem): AgentInputItem;
export {};
//# sourceMappingURL=provider-refusal.d.ts.map