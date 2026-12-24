/** Internal operation lifetime. CLI callers without a host keep their usual lifetime. */
export interface PluginOperation {
    readonly signal: AbortSignal;
    readonly isCurrent?: () => boolean;
    /** The host serializes local publication; network preparation never enters here. */
    readonly commit?: <A>(run: () => Promise<A>) => Promise<A>;
    readonly committing?: boolean;
}
/** Shared abort reason used when an explicit write preempts background management. */
export declare const PLUGIN_BACKGROUND_PREEMPTED_MESSAGE = "Plugin background management yielded to an explicit write";
export declare function withPluginOperation<A>(operation: PluginOperation, run: () => Promise<A>): Promise<A>;
export declare function pluginOperationSignal(): AbortSignal | undefined;
/** True when the host cancelled/preempted the current plugin operation (never mid-commit). */
export declare function isPluginOperationAborted(): boolean;
/** The host's abort reason for the current plugin operation, if it is aborted. */
export declare function pluginOperationAbortReason(): unknown;
/** Stop normal work at a stage boundary without reporting a business failure. */
export declare function throwIfPluginOperationAborted(): void;
/** True only for the explicit-write preemption abort (not authority changes or other cancels). */
export declare function isPluginOperationExplicitWritePreemption(error?: unknown): boolean;
/** Check again after preparation/lock acquisition, before publishing shared state. */
export declare function assertPluginOperationCurrent(afterLock?: boolean): void;
/** Nested storage operations share the same commit; a started publication must settle. */
export declare function withPluginCommit<A>(run: () => Promise<A>): Promise<A>;
//# sourceMappingURL=plugin-operation.d.ts.map