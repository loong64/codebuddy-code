import { type IdentityView, type JsonlEnd } from './jsonl-read-projection';
import { type TranscriptLine } from './transcript-branch';
export interface LocalLaneTip {
    tip: string | null;
    /** Absent for a volatile lane move or when the durable boundary is unknown. */
    end?: JsonlEnd;
}
/** Called under the per-file write lock. The footer is the only acceptance point. */
export declare function writeJsonlReplacement(filePath: string, appended: TranscriptLine[], expectedTip: string | null, lane?: LocalLaneTip, view?: IdentityView, signal?: AbortSignal): Promise<LocalLaneTip>;
//# sourceMappingURL=local-jsonl-replacement.d.ts.map