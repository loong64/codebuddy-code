import type { Model } from '@openai/agents-core';
import type { Session } from '../session/session-protocol';
export declare function hasTranscriptFence(model: Model, session: Session): boolean;
/** Start the provider request after approval. Hold its first response event so the SDK cannot
 * execute another tool or finish the turn while the previous step's local append is outstanding. */
export declare function withTranscriptFence(model: Model, session: Session): Model;
//# sourceMappingURL=model-transcript-fence.d.ts.map