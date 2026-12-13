import type { Session } from './session-protocol';
/** A physical result runs Stop once. Never wait here: this caller may own PTL. */
export declare function claimStopHookExecution(session: Session, result: object): boolean;
/** A dispatched continuation owns Stop/FinalStop; ignore a late predecessor callback. */
export declare function handOffCompactionStopHooks(result: object): void;
//# sourceMappingURL=compaction-stop-hooks.d.ts.map