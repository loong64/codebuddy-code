/**
 * 生成对外协议 v1.0 要求的 unified diff 文本。
 *
 * 与 packages/core 里的 `PatchUtils.generatePatch` 不同，这里不加任何自定义
 * 头（PatchUtils 会前置 `@@ Line range:` 标记），保证 ClickHouse 落库的
 * `codeDiff` 是标准 unified format，便于客户报表直接消费。
 *
 * 说明：
 *   - filePath 同时用于 unified diff 头部和 `--- a/` / `+++ b/` 标记，与
 *     对外协议一致；调用方应当传入仓库相对路径（POSIX 风格）。
 *   - 如果 oldContent 与 newContent 完全相同，returns ''（空串），调用方应
 *     视为"无变更"并跳过上报。
 */
export declare function buildUnifiedDiff(filePath: string, oldContent: string, newContent: string): string;
/**
 * 在 unified diff 内容超过 maxBytes 时截断，并在末尾追加截断标记。
 *
 * 返回包含两个字段的对象，方便 reporter 同时上报"是否被截断"。
 */
export declare function truncateDiff(diff: string, maxBytes: number): {
    content: string;
    truncated: boolean;
};
/**
 * 计算 oldContent → newContent 的净增/净减统计。
 *
 * 仅做"基于换行的简单统计"，不做 myers diff；用于 telemetry payload 的
 * lineCount / characterCount 字段。这是聚合粗粒度数字，不参与对外协议
 * `lineStats.summary`（那个由后端归因聚合器算）。
 *
 * 字符差按 codepoint length 计算（不做 grapheme cluster），与对外协议
 * codeDiff 文本字节数无关，仅用于聚合维度。
 */
export declare function computeChangeStats(oldContent: string, newContent: string): {
    addedLines: number;
    addedCharacters: number;
};
