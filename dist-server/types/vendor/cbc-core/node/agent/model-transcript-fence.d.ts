import type { Model } from '@openai/agents-core';
export declare function hasTranscriptFence(model: Model): boolean;
/** Start the provider request after approval. Hold its first response event so the SDK cannot
 * execute another tool or finish the turn while the previous step's local append is outstanding. */
export declare function withTranscriptFence(model: Model): Model;
//# sourceMappingURL=model-transcript-fence.d.ts.map