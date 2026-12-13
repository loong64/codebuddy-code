interface RunSignalOwner {
    readonly session: object;
    readonly signal: AbortSignal;
}
export declare function runWithAgentRunSignal<T>(session: object, signal: AbortSignal, callback: () => T): T;
/** The physical runner that owns this async call, if it was started in a run scope. */
export declare function currentAgentRun(): RunSignalOwner | undefined;
export declare function getAgentRunSignal(session: {
    abortSignal?: AbortSignal;
} | undefined): AbortSignal | undefined;
export {};
//# sourceMappingURL=agent-run-signal.d.ts.map