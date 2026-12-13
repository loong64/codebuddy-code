/** Only prune if every normalized glob alternative still has the same literal prefix. */
export declare function canPruneWindowsGlob(pattern: string, directoryPrefix: string): boolean;
/** Exclude unrelated siblings without making the selected directory an explicit rg input. */
export declare function windowsGlobExclusions(searchDir: string, directoryPrefix: string, signal?: AbortSignal): Promise<string[]>;
