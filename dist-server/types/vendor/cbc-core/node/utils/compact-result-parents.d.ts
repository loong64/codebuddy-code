import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
/** Restore a compact result's explicit order, preserving retained messages verbatim. */
export declare function compactResultParents(history: AgentInputItem[]): Map<number, string | undefined>;
/** Expand retained rows absorbed by an idempotent host store, leaving ordinary history untouched. */
export declare function materializeCompactResults(history: AgentInputItem[]): AgentInputItem[];
//# sourceMappingURL=compact-result-parents.d.ts.map