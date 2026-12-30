import type { ReviewVfsSettleChangesInput } from './service';
export interface CleanupTurnRef {
    requestId?: string;
    turnId?: string;
}
/** Match relative path (both slash directions) or boundary-delimited basename in raw or decoded text. */
export declare function mentionsFile(rawHaystack: string, relPath: string, basename?: string): boolean;
declare function toolKind(name: string): "write" | "read" | "edit" | "skill" | "other" | "agent" | "shell" | "repl" | "present";
type ToolKind = ReturnType<typeof toolKind>;
export interface ProjectionNotes {
    reason?: string;
}
export interface ProjectedCleanupCandidate {
    id: string;
    hostPath: string;
    path: string;
    size?: number;
    activity: ToolKind[];
    referencedBy: string[];
}
export interface TempCleanupProjection {
    candidates: ProjectedCleanupCandidate[];
    userIntent: string;
    reply: string;
    tools: Partial<Record<ToolKind, number>>;
    outputs: string[];
    siblings: string[];
    /** Remove any AI-selected cleanup IDs that are transitively required by files kept after AI classification. */
    filterKeptDependencies(selectedIds: ReadonlySet<string>): Set<string>;
}
export declare function projectTempCleanupCandidates(input: ReviewVfsSettleChangesInput, notes?: ProjectionNotes): TempCleanupProjection | undefined;
export {};
