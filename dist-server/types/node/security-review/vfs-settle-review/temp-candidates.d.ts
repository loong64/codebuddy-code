import type { VfsSettleInputEntry } from './service';
export declare function isGitUnitPath(hostPath: string): boolean;
/** CLI-side defense-in-depth guard for persistent agent memory, skills, rules, plans, and settings (server holds the full host-asset list). */
export declare function isProtectedAgentAssetPath(hostPath: string, dataFolderName?: string): boolean;
export declare function sqliteSidecarBase(hostPath: string): string | undefined;
export declare function isLinkEntry(entry: VfsSettleInputEntry): boolean;
export declare function isSensitiveSecurityPath(hostPath: string): boolean;
export declare function isExplicitTempDirPath(relativePath: string): boolean;
export declare function isTempLikeFilename(relativePath: string): boolean;
/** Neither this external directory nor any of its descendants may ever be cleaned via external target scoping. */
export declare function isDisallowedExternalSubtree(hostPath: string): boolean;
/** Too broad to act as an external working root itself (specific subdirectories such as C:\Temp\...\ws_p2 remain eligible). */
export declare function isBroadExternalRoot(dirPath: string, homeDir?: string, tempDir?: string): boolean;
export declare function isCodeProjectRoot(workspaceRoot: string): boolean;
export declare function isCodeProjectWorkingPath(relativePath: string): boolean;
export declare function isTempCleanupCandidateEntry(entry: VfsSettleInputEntry): boolean;
/** Never infer permission for a directory or for another member of a structural unit. */
export declare function eligibleNewFiles(entries: readonly VfsSettleInputEntry[]): VfsSettleInputEntry[];
