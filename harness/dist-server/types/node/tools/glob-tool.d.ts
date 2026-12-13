import { Logger } from '@celljs/core';
import { Session } from '../../vendor/cbc-core/node/index.js';
import { ToolArg, ToolNames } from '../../vendor/cbc-shared/node/index.js';
import { Workspace } from '../../workspace/runtime/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { z } from 'zod';
import { SandboxPermissionFileTool } from './sandbox-permission-file-tool';
import { Tool, ToolCallArgumentRenderer, ToolResult } from './tool-protocol';
declare const GlobParameters: z.ZodObject<{
    pattern: z.ZodString;
    path: z.ZodOptional<z.ZodString>;
    limit: z.ZodDefault<z.ZodNumber>;
    offset: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    limit: number;
    offset: number;
    pattern: string;
    path?: string | undefined;
}, {
    pattern: string;
    path?: string | undefined;
    limit?: number | undefined;
    offset?: number | undefined;
}>;
/**
 * Bounded scan window for Glob (#196328).
 *
 * limit/offset used to be applied only after ripgrep had enumerated — and, because
 * of `--sort=modified`, stat'ed — every match in the tree, so a `limit: 1` request
 * paid the same cost as a full listing and easily exhausted the 30s search budget
 * on large / slow directories. The scan now stops once the requested window is
 * collected.
 *
 * The floor keeps the match set complete for ordinary directories, which are
 * then ordered by modification time exactly as before. Beyond it results are
 * delivered in path order (truncated once the window fills): the result is the
 * first N matches in path order and is returned in that order (not re-sorted by
 * mtime). The window size depends on `offset + limit`, so only an order that is
 * a stable prefix across window sizes keeps successive pages from overlapping
 * or skipping files; path order is, a per-window mtime order is not. A truncated
 * search is reported to the model via a tool hint.
 * Exported for tests.
 */
export declare const GLOB_SCAN_WINDOW_FLOOR = 5000;
export declare class GlobTool extends SandboxPermissionFileTool implements Tool {
    protected readonly workspace: Workspace;
    protected readonly logger: Logger;
    /**
     * Tool-level timeout (ms) bounding the WHOLE glob search, including the
     * fallback path. Exposed as an instance field so tests can shrink it.
     */
    protected fallbackTimeoutMs: number;
    name: ToolNames;
    isConcurrencySafe(): boolean;
    aliases: string[];
    parameters: z.ZodObject<{
        pattern: z.ZodString;
        path: z.ZodOptional<z.ZodString>;
        limit: z.ZodDefault<z.ZodNumber>;
        offset: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        limit: number;
        offset: number;
        pattern: string;
        path?: string | undefined;
    }, {
        pattern: string;
        path?: string | undefined;
        limit?: number | undefined;
        offset?: number | undefined;
    }>;
    argumentRenderer: ToolCallArgumentRenderer;
    resolveNeedPermissionArgs(runContext: RunContext, input: z.infer<typeof GlobParameters>, callId?: string): ToolArg[];
    resolveThrownErrorCode(error: unknown): string;
    execute(input: z.infer<typeof GlobParameters>, context: RunContext<Session>): Promise<ToolResult>;
    /**
     * Run the glob search under a hard tool-level timeout that covers BOTH the
     * ripgrep path and the npm `glob` fallback. The previous implementation only
     * bounded ripgrep; the fallback could hang forever (#59151).
     *
     * The timeout is enforced via `Promise.race` against a timer, so the tool is
     * guaranteed to settle after {@link GLOB_FALLBACK_TIMEOUT_MS} even if the
     * underlying `glob()` walk does not honor the abort signal promptly. We also
     * abort the derived controller so the in-flight ripgrep child / glob walk is
     * asked to stop and is not leaked.
     */
    private searchWithTimeout;
    /**
     * 搜索根是否位于慢速网络盘（WFS/CephFS/NFS/SMB）。
     * 只用于决定超时提示的文案，不改变搜索预算。
     * 暴露为实例方法，便于单测替换探测结果。
     */
    protected isOnSlowNetworkFs(searchDir: string): Promise<boolean>;
    /**
     * Try ripgrep first, fall back to npm `glob` only for genuine "ripgrep
     * unavailable / failed to run" errors. A timeout or abort must NOT fall back
     * (the fallback would just hang on the same huge directory), so those are
     * detected and rethrown instead.
     */
    private runSearch;
    private isRipgrepAvailable;
    private shouldFallbackFromRipgrep;
    private runFallbackSearch;
    /** Whether an error came from a search timeout or abort (no fallback allowed). */
    private isTimeoutOrAbortError;
    private classifyGlobError;
    private wrapGlobError;
    private isTimeoutError;
    /**
     * 是否已确定为「超时」失败：rg 超时会被 {@link wrapGlobError} 包成
     * ToolExecutionError（message 前缀变成 `glob error:`），所以要同时看错误码。
     */
    private isTimeoutFailure;
    private isAbortError;
    private isPermissionError;
    private isPathError;
    private isPatternError;
    private isPatternValidationError;
    private isInvalidParamsError;
    private getErrorDetails;
    private createEmptyResult;
    private resolveSearchDirectory;
    /**
     * Number of matches the search may collect before it is stopped.
     *
     * `offset + limit` is the minimum the caller needs; the floor keeps every
     * ordinary directory on the exact pre-#196328 result (complete match set,
     * pagination over one mtime-ordered sequence). Larger match sets are
     * truncated to a path-ordered window and the truncation is reported.
     */
    private resolveScanWindow;
    /**
     * Put a collected window into its display order.
     *
     * Only a complete match set within {@link GLOB_SCAN_WINDOW_FLOOR} is
     * ordered by modification time (stats run inside the search, so they are
     * bounded by the same tool timeout), i.e. exactly the sets the pre-#196328
     * code returned in full.
     *
     * Everything else is path order. That includes a page whose `offset + limit`
     * window happens to cover the whole match set even though the set is larger
     * than the floor: the earlier pages of the same search were truncated to
     * path order, and re-sorting just this page by mtime would repeat or skip
     * files across the page boundary. Path order is a stable prefix across
     * window sizes, so every page of a large set slices one sequence.
     */
    private finalizeWindow;
    /** Byte-wise path order; stable across runs, used for tie-breaks and window selection. */
    private static comparePaths;
    /**
     * Order a bounded match window by modification time, oldest first — the same
     * direction as ripgrep's `--sort=modified`, which Glob used before #196328 and
     * still uses on the session-VFS path.
     *
     * Only the collected window is stat'ed (never the whole tree), which is the
     * point of #196328. Files that disappear between the search and the stat are
     * kept (ordered as oldest) rather than silently dropped from the count.
     */
    private sortByModifiedTime;
    private normalizeGlobParams;
    /**
     * Never `--sort=modified` on the bounded path: ripgrep then stats every match
     * and emits nothing until the whole tree is sorted, so a result cap could not
     * bound the work (#196328). `--sort=path` streams in walk order and stops at
     * `maxResults`; the window is ordered in {@link finalizeWindow} (mtime for a
     * complete set within the floor, path order otherwise).
     */
    private performRipgrepGlobSearch;
    private performFallbackGlobSearch;
    private get rootDirectory();
}
export {};
