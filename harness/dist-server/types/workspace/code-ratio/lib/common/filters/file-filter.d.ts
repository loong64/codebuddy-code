/**
 * AI 代码变更过滤器。
 *
 * T3 阶段按 T3 前置确认走"方案 A"：只过滤二进制文件和超大 diff。lockfile /
 * generated 目录等扩展过滤留到后续任务，需要按客户反馈再调，避免一上来过
 * 度过滤导致漏数据。
 */
/**
 * 默认 unified diff 最大字节数；超过后截断而不是丢弃，由 reporter 决定如何处理。
 *
 * 2026-05-21 由 64KB 调到 1MB（见 iWiki 4020543962 §16.6）。
 *
 * 根因：case4 (commit 4a381ddc) 一次 AI 多轮优化产生约 817 行 Java 大文件，
 * 单次 code_change_event 的 unified diff ≈ 70KB，超过原 64KB 阈值被截断。
 * 后果是 commit 后 304 行（约 37%）在 code_change_event 里根本没上报到后端，
 * 后端 Pass 1 exact-text 无命中、Pass 2 退化按相似度匹配 → 误判 Partial
 * （146 行 partial，用户期望 0 行）。
 *
 * 1MB 覆盖率分析：
 *   - 典型源码单文件几百 KB（含注释 + 多语言时偏大）
 *   - 1MB 覆盖 99%+ 的实际单文件场景
 *   - 后端 ClickHouse codeDiff 列无上限，传输无瓶颈
 *
 * 仍保留截断兜底（不是无限大），防止用户误传 build 产物 / 巨型 JSON 配置。
 * 超 1MB 时 reporter 会带 codeDiffTruncated=true 上报，后端可观测。
 */
export declare const DEFAULT_MAX_DIFF_BYTES: number;
/**
 * 检测内容是否是二进制。
 *
 * 检查策略：扫描文本前 8 KB（已经足够覆盖 PE / ELF / PNG / PDF 等常见格式
 * 的 magic 区域），出现 NUL 字节即认为是二进制。
 *
 * 注：Windows 下 UTF-16 文件首字节是 BOM（FF FE / FE FF），不会含 NUL 字节，
 * 所以可能误判为文本；这是 T3 阶段的可接受风险，后续可加 BOM 检查再细化。
 */
export declare function isBinaryContent(content: string | undefined): boolean;
/**
 * 判断 oldContent / newContent 之一是否会让 reporter 走"二进制跳过"路径。
 */
export declare function shouldSkipForBinary(oldContent: string | undefined, newContent: string): boolean;
