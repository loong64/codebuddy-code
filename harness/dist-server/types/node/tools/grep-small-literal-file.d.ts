export declare const MAX_GREP_LITERAL_FILE_BYTES: number;
export declare const MAX_GREP_SMALL_FILE_BYTES: number;
export interface SmallSingleFileSearchOptions {
    pattern: string;
    outputMode: 'content' | 'files_with_matches' | 'count';
    caseInsensitive?: boolean;
    lineNumbers?: boolean;
    beforeContext?: number;
    afterContext?: number;
    context?: number;
    maxResults?: number;
    maxOutputLength?: number;
}
export interface SmallSingleFileSearchResult {
    output: string;
    truncated: boolean;
}
/** Return undefined when the caller should run the normal ripgrep search. */
export declare function matchSmallLiteralFile(filePath: string, pattern: string, signal: AbortSignal): Promise<boolean | undefined>;
/**
 * In-process fast path for searching a small local single file without spawning ripgrep.
 * Returns undefined whenever the file or pattern cannot be safely handled in-process.
 */
export declare function searchSmallSingleFile(filePath: string, options: SmallSingleFileSearchOptions, signal: AbortSignal): Promise<SmallSingleFileSearchResult | undefined>;
