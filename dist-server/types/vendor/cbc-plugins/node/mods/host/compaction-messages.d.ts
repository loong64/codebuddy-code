import type { AgentInputItem } from '../../../../cbc-shared/node/index.js';
import type { SessionMessage } from '../types/claude-code';
export declare const COMPACTION_MESSAGE_LIMITS: Readonly<{
    messages: 10000;
    tools: 10000;
    bytes: number;
    depth: 64;
    nodes: 1000000;
}>;
export interface CompactionMessageCodec {
    toMessages(history: readonly AgentInputItem[]): SessionMessage[];
    fromMessages(messages: unknown): AgentInputItem[];
    dispose(): void;
}
export declare function createCompactionMessageCodec(): CompactionMessageCodec;
//# sourceMappingURL=compaction-messages.d.ts.map