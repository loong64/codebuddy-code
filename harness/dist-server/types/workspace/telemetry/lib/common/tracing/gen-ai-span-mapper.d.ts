/**
 * GenAI 语义映射 —— 纯函数。
 *
 * 把 CodeBuddy 自建 span（`span.type` + 中性 `llm.*` / `workbuddy.*` 属性）映射为
 * agentLens / 智研 LLM 监控要求的 `gen_ai.*` / OpenInference 语义字段。
 *
 * 设计原则（见 docs/agentlens-genai-semconv/README.md）：
 * - 纯函数、无副作用、无 I/O，便于单测；不抛异常（异常在 exporter 侧 fail-open）。
 * - 只【读】原 span 属性/事件，产出【叠加了 gen_ai.* 的新属性集合】+ 可选的新 span.name。
 * - 原始属性一律保留（不删除），gen_ai.* 叠加其上；总属性数在 128 限内可接受。
 * - 缺失字段不伪造、不强设，best-effort 输出。
 */
import type { Attributes } from '@opentelemetry/api';
import type { ReadableSpan } from '@opentelemetry/sdk-trace-base';
export interface GenAiMapResult {
    /** 叠加了 gen_ai.* 的完整属性集合，直接用于导出。 */
    attributes: Attributes;
    /** 若需覆写 span.name（TOOL kind 用具体 tool 名），否则 undefined。 */
    name?: string;
}
/**
 * 把单个 span 映射为携带 gen_ai.* 语义的属性集合。
 * 未识别的 span.type 只补通用字段、不标 kind。
 * 注：model_request 在 agentlens 上报链路已被 GenAiSemanticSpanExporter 过滤，
 * 正常不会走到这里；即便走到也只补通用字段、不标 kind（fail-open 兜底）。
 */
export declare function mapSpanToGenAi(span: ReadableSpan): GenAiMapResult;
