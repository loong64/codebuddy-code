import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
export declare const PREPARED_HISTORY_IMAGE_PROFILE: unique symbol;
export declare function forgetHistoryImageText(item: AgentInputItem): void;
export declare function rememberHistoryImageText(item: AgentInputItem, text: string, profile: number, expectedProjection: string): void;
export declare function historyImageText(item: AgentInputItem, profile: number): string | undefined;
export declare function releaseUnselectedHistoryImageText(history: AgentInputItem[], input: AgentInputItem[]): void;
//# sourceMappingURL=history-image-text.d.ts.map