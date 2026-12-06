/**
 * @genie/cbc-worker/host — the main-thread half without the session helpers.
 *
 * Same `WorkerHost`, launch options and frame protocol as the package root, minus `inSession`
 * (`session-scope.ts`), which pulls in `@genie/cbc-core`. Consumers outside CodeBuddy Code's
 * session model (e.g. the WorkBuddy daemon) import from here so a worker does not drag the agent
 * core into their bundle.
 */
export * from '../protocol/frames';
export * from '../protocol/peer';
export * from '../protocol/spec';
export * from './launch';
export * from './worker-host';
//# sourceMappingURL=index.d.ts.map