import { AsyncLocalStorage } from 'node:async_hooks';
import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { Session } from '../session/session-protocol';
export interface CompactHistorySnapshot {
    readonly items: readonly AgentInputItem[];
    readonly lastMessageId: string | undefined;
    readonly requestId: string | undefined;
}
export declare function captureCompactHistory(session: Session): CompactHistorySnapshot;
export declare class CompactEmptyHistoryError extends Error {
    constructor();
}
export declare class CompactHistoryChangedError extends Error {
    constructor();
}
/** Only history admission reads this scope; it does not own compaction lifecycle. */
interface CompactHistoryAdmission {
    items: AgentInputItem[];
    retainedItems: ReadonlySet<AgentInputItem>;
    expected: CompactHistorySnapshot;
    signal?: AbortSignal;
}
export declare const compactHistoryAdmission: AsyncLocalStorage<CompactHistoryAdmission>;
export declare function compactAdmissionFor(input: string | AgentInputItem[]): CompactHistoryAdmission | undefined;
export declare function isRetainedCompactItem(item: AgentInputItem): boolean;
/** Called under the session history lock, before processors can change the session. */
export declare function prepareCompactHistoryWrite(session: Session, { expected, items }: CompactHistoryAdmission): {
    rollback(): void;
    prepareTrim(): () => void;
};
export {};
//# sourceMappingURL=compact-history-admission.d.ts.map