/**
 * Workflow runtime prelude —— 在 vm 上下文里硬化全局对象。
 *
 * 单一职责:产出一段会被 prepend 到用户脚本前的 JS 文本,作用是:
 * - 把 `Date.now`、`Math.random`、`new Date()` 替换成抛错或固定行为,
 *   即使有人用动态字符串拼绕过编译期正则,运行期仍会被 catch。
 * - 提供一个稳定的、可在调用方覆写的 fixedTimeMs 占位符(默认 0)。
 *
 * 设计:用 class 包成"prelude builder",而不是裸字符串,便于后续按版本演进。
 */
export declare class WorkflowRuntimePrelude {
    /** Prelude 版本,改动时凑配 cache key 失效 */
    static readonly PRELUDE_VERSION = 1;
    /**
     * 产出 prelude 文本。
     * @param fixedTimeMs 给 Date.now / new Date 注入的固定时间(默认 0)。
     */
    build(fixedTimeMs?: number): string;
}
