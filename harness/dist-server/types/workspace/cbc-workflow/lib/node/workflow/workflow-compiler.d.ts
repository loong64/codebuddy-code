/**
 * WorkflowCompiler —— AST → vm.Script.
 *
 * 单一职责:
 * 1. 静态扫描 sourceText 是否包含 `Date.now` / `Math.random` / `new Date()`(与运行期 prelude 双层防御)。
 * 2. 调用 `new vm.Script(text, { ... })` 编译,捕获语法错误。
 *
 * 不负责:meta 校验(parser 已做)、运行(runner 做)。
 */
import type { WorkflowCompiler, WorkflowCompileResult, WorkflowParseResult } from './workflow-protocol.js';
export declare class WorkflowCompilerImpl implements WorkflowCompiler {
    compile(parsed: WorkflowParseResult): WorkflowCompileResult;
    /**
     * 扫描违禁模式,返回所有出现位置(行列号)。
     * 跳过 metaLoc 范围内(meta 字面量不会真调用)以及字符串/注释里的命中(误报过滤)。
     */
    private scanDeterminism;
    /**
     * 粗略判断 offset 是否落在字符串/注释里。从 0 扫到 offset,跟踪
     * single-quote / double-quote / template / line-comment / block-comment 状态。
     * 不完美(不识别正则字面量),但够过滤误报。任何"漏过"由运行期 prelude 兜底。
     */
    private isInsideStringOrComment;
    private offsetToLineCol;
    /**
     * 决策 wrapper 形态(详见上方注释)。
     *
     * 三种形态:
     *   - 空脚本 → IIFE 直接 return undefined
     *   - 单一表达式(顶层只有一个表达式语句,不含语句分隔符)→ 形态 A,包成 `return ( <expr> )`
     *   - 其他(多语句、声明、含 return 的复杂脚本)→ 形态 B,直接注进 IIFE body,
     *     用户必须自己写 `return` 才能拿到值(对齐 cc 行为)
     *
     * 为什么不用 AST:WorkflowParser 已经过 esprima 解析过了,但解析结果不暴露 AST 给外部
     * (违反 SRP);compiler 这里再做一次轻量扫描更克制 —— 只判断"是不是单一表达式"。
     */
    private wrapSource;
    /**
     * 判断 source 是不是"单一表达式"(没有语句分隔符的顶层 source)。
     * 准则:顶层(深度 0,不在 string/comment 里)出现以下任一即视为多语句:
     *   - `;` 之后还有非空白内容
     *   - 换行 `\n` 跨过(不在括号内的)语句边界 —— 这条很难精确判,所以**保守起见**:
     *     只接受顶层完全没有 `;` 且(去掉首尾包裹的括号/IIFE 后)没有 `function`/`const`/`let`/
     *     `var`/`class`/`return`/`if`/`for`/`while` 等关键字开头。
     *
     * 这个启发式覆盖最常见的 cc 用例(`agent("hi")`, `(async () => agent("hi"))()`,
     * `parallel([...])`, `pipeline([...])` 等)。多语句脚本走 (B) 路径完全不受影响。
     */
    private isSingleExpression;
    /**
     * 跳过前导空白与注释(line `//...` 与 block 注释),返回剩余子串。
     * 用于 `isSingleExpression` 的 keyword 判定 —— 不能被头部的注释(例如形如
     * `/`+`* foo *`+`/ const x = 1` 这种)把判定带偏。
     */
    private stripLeadingWhitespaceAndComments;
    /**
     * @deprecated 保留给未来需要的扩展;当前 wrapSource 只用 isSingleExpression。
     * 顶层 return 扫描:从头到尾跟踪字符串/注释/括号深度,深度 0 时才认 `return` 关键字。
     */
    private hasTopLevelReturn;
    private compileScript;
}
