/** Eval-only projection of the final provider payload; never contains messages or headers. */
export interface EvalModelRequestReceipt {
    version: 1;
    requestBodyId: string;
    requestedModel: string;
    sentModel: string;
    tools: unknown[];
    toolsSha256: string;
    toolChoice: unknown;
    parallelToolCalls: unknown;
}
export interface EvalModelResponseReceipt {
    version: 1;
    requestBodyId: string;
    reportedModel?: string;
    usage?: {
        inputTokens?: number;
        outputTokens?: number;
        totalTokens?: number;
        requests?: number;
    };
}
/** Decode the exact post-processor payload, including gzip used by the product gateway. */
export declare function evalModelRequestReceipt(requestBodyId: string, requestedModel: string, data: unknown): EvalModelRequestReceipt;
/** Whitelist usage counters; model output and providerData never enter a schema receipt. */
export declare function evalModelResponseReceipt(requestBodyId: string, response: {
    model?: string;
    usage?: unknown;
}): EvalModelResponseReceipt;
/**
 * The eval child already speaks stream-json. Receipts share that bounded evidence channel as whole lines.
 * Never throws: it runs on the model-call path. The callback form keeps runtimes that report write
 * errors synchronously from throwing here; a failed write loses this receipt, like the rest of stdout.
 */
export declare function emitEvalModelReceipt(subtype: 'eval_model_request' | 'eval_model_response' | 'eval_model_receipt_error', receipt: unknown): void;
