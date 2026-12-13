/**
 * 终端显示宽度 —— 纯函数，零依赖。
 *
 * 为什么不用 `string-width`：它是 ESM-only，而这一层要能被仓库的
 * CJS ts-node + mocha 测试环境 require（见 agent-view-render.ts 头注）。
 * 这里只需要「东亚宽字符占 2 格」这一档精度：列宽计算差 1 格就会把
 * 整行推下去换行，差得更多的场景（罕见组合 emoji）在会话名里几乎不出现。
 */
/** 字符串的终端显示宽度（列数） */
export declare function displayWidth(text: string): number;
/**
 * 按显示宽度截断，超出部分以 `…` 结尾；结果显示宽度保证 ≤ width。
 *
 * 与按字符数截断的区别：`truncate('会话名称很长', 6)` 按字符数会留下
 * 5 个汉字 + `…` = 11 格，把同一行右侧的所有列推下去换行。
 */
export declare function truncateToDisplayWidth(text: string, width: number): string;
/** 右侧补空格到指定显示宽度（不足时原样返回，不截断） */
export declare function padEndToDisplayWidth(text: string, width: number): string;
