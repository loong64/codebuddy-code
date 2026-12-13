type JobLockDirectoryLister = (path: string) => Promise<string[]>;
/** Test-only hook to make recoverDeadOwner listing order deterministic. Reset after each test. */
export declare function setJobLockDirectoryListerForTests(lister?: JobLockDirectoryLister): void;
export declare function acquireJobMutationLock(lockPath: string): Promise<() => Promise<void>>;
export {};
