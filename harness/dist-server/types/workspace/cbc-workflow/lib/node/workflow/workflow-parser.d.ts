/**
 * WorkflowParser 实现 —— 把脚本文本解析成 AST + 字面量化 meta。
 *
 * 单一职责:解析。不做编译、不做运行、不做副作用。
 *
 * meta 字面量化规则(对齐深度文档 §"meta 协议"):
 * - meta 必须是顶层 `meta = { ... }` 或 `const/let/var meta = { ... }`,且 RHS 是 ObjectExpression。
 * - ObjectExpression 的所有 property 必须是:
 *     - 普通命名 key(Identifier 或 字符串字面量)
 *     - 值是字面量、ArrayExpression、ObjectExpression 之一
 * - 禁止 method、accessor、computed key、SpreadElement、TaggedTemplateExpression。
 * - TemplateLiteral 仅在 expressions 为空时允许(纯字符串模板)。
 * - 一元运算符:仅 `-` 用于数字字面量(`-1`)。
 * - 保留键禁用:`__proto__`、`constructor`、`prototype`。
 *
 * 字段语义校验由本类负责浅校验(类型 + 黑名单),深度校验在 compiler 阶段或运行时。
 */
import type { WorkflowParser, WorkflowParseResult, WorkflowSource } from './workflow-protocol.js';
export declare class WorkflowParserImpl implements WorkflowParser {
    parse(source: WorkflowSource): WorkflowParseResult;
    private parseAst;
    /**
     * 在顶层 body 找 meta 声明,支持以下三种形态:
     *   const meta = { ... }
     *   let meta = { ... }
     *   var meta = { ... }
     *   meta = { ... }(裸赋值,在沙箱里也能用)
     * 找到第一个就返回。
     */
    private findMetaDeclaration;
    private literalizeMeta;
    private assertProperty;
    private extractPropertyKey;
    private assertKeyAllowed;
    /** 把 AST 值节点递归还原成 JS 字面量。任何非字面量节点都抛错。 */
    private literalizeValue;
    private validateMetaShape;
    private fail;
}
/**
 * 去除脚本中的 `export ` / `export default ` 前缀关键字(对齐 CC v2.1 脚本约定)。
 *
 * 替换为等长空白,保留 offset / line / column,
 * 让 acorn / compiler 报错位置仍精确指向原文。
 *
 * 仅匹配语句开头(行首,允许前导空白)的 `export`,避免误改字符串中的同名字符。
 *
 * 暴露给单测 —— 纯函数。
 */
export declare function stripExportKeywords(text: string): string;
