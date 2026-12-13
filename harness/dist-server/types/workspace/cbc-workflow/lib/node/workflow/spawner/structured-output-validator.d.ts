/**
 * StructuredOutputValidator —— 校验子 agent 文本输出是否符合 JSON Schema。
 *
 * 单一职责:JSON 解析 + AJV 校验。
 * - 输入:result.text(子 agent 文本)+ schema(jsonschema-draft-7 子集)
 * - 输出:解析后的对象(校验通过)或 ValidationFailure(失败)
 *
 * **JSON 容错策略**(LLM 实战中常见三种"画蛇添足"):
 *   1. 严格 `JSON.parse(text)` — 99% 情况能过
 *   2. 失败 → 试 `extractFencedJson(text)`:剥 ` ```json ... ``` ` / `~~~json ... ~~~` 围栏
 *   3. 还失败 → 试 `extractBalancedObject(text)`:从首个 `{` 找到匹配的 `}`,忽略前后 prose
 *   4. 仍失败 → 抛 `ValidationError`,把原 text 一并带上(由 retry policy / debug 用)
 *
 * 不负责:重试(SchemaRetryPolicy 干)、决定 prompt 怎么改(由调用方包装)。
 */
export declare class StructuredOutputValidator {
    private readonly ajv;
    private readonly cache;
    /**
     * @returns parsed value when validation passes
     * @throws  StructuredOutputValidationError(包含错误细节)
     */
    validate(text: string, schema: Record<string, unknown>): unknown;
    /**
     * Visible-for-testing:LLM 输出 → 解析对象。三步 fallback:
     *   1) 直接 JSON.parse(原文)
     *   2) 剥 markdown 围栏
     *   3) 找首个匹配的 `{...}` 块
     *
     * 任意一步成功即返回 value;全部失败则返回 error 字符串。
     */
    static lenientParse(text: string): {
        value?: unknown;
        error?: string;
    };
    private compile;
}
export declare class StructuredOutputValidationError extends Error {
    readonly ajvErrors?: unknown[] | undefined;
    readonly rawText?: string | undefined;
    constructor(message: string, ajvErrors?: unknown[] | undefined, rawText?: string | undefined);
}
