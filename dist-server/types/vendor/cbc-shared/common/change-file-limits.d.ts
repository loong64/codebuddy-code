/**
 * Shared bounds for change listings across the SCM server, change manifests,
 * and agent turn/session accumulators.
 */
/** Maximum number of files carried by one change listing or summary (2000). */
export declare const CHANGE_LIST_MAX_FILES = 2000;
/** Validate an optional change-listing limit; defaults to {@link CHANGE_LIST_MAX_FILES}. */
export declare function resolveChangeListMaxFiles(value?: number): number;
//# sourceMappingURL=change-file-limits.d.ts.map