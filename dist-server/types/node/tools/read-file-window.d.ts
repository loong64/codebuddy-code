/** 单次区间读取的字节上限：1 MiB，与 VFS worker 的块上限一致。 */
export declare const RANGE_CHUNK_BYTES: number;
/** 宿主文件流的块大小；沿用历史值，避免一次读入过多字节。 */
export declare const STREAM_CHUNK_BYTES: number;
export interface LineWindow {
    /** 窗口内的行，以 `\n` 连接；不含尾部换行。 */
    content: string;
    /** 窗口第一行的行号（1-based）。 */
    startLine: number;
    /** 文件总行数；读到窗口上限提前停时未知。 */
    totalLines?: number;
    /** 窗口之后还有行。 */
    omittedLines: boolean;
    shortenedLines: boolean;
    shortenedLineCount: number;
}
export interface LineWindowOptions {
    offset?: number;
    limit?: number;
    /** 单行超过该长度即原地截断。 */
    maxLineLength: number;
    /** 未显式给 limit 时的窗口行数上限。 */
    defaultMaxLines: number;
}
/** 按字节区间读取：返回 [offset, offset+length) 内最多 length 字节。 */
export type ByteRangeReader = (offset: number, length: number) => Promise<{
    data: Uint8Array;
    eof: boolean;
}>;
/** 整份内容已在内存（小文件）：单遍扫描，窗口外只计数，totalLines 精确。 */
export declare function scanContentWindow(content: string, options: LineWindowOptions): LineWindow;
/** 沙箱/区间读取路径：按块拉取，读满窗口即停。 */
export declare function readLineWindowFromRanges(readRange: ByteRangeReader, encoding: string, options: LineWindowOptions, chunkSize?: number): Promise<LineWindow>;
/** 宿主（无沙箱）路径：fs 流按块喂给扫描器，读满窗口立即销毁流。 */
export declare function readLineWindowFromStream(filePath: string, encoding: string, options: LineWindowOptions, chunkSize?: number): Promise<LineWindow>;
