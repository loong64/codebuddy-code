import type { Logger } from '@celljs/core';
import type { ExportResult } from '@opentelemetry/core';
import type { ReadableSpan, SpanExporter } from '@opentelemetry/sdk-trace-base';
/**
 * GenAiSemanticSpanExporter —— 装饰器模式包装真实 exporter。
 *
 * 作用：在 span 发往后端前，把 CodeBuddy 自建的中性 `llm.*` / `workbuddy.*` 属性
 * 映射为 agentLens / 智研 LLM 监控的 `gen_ai.*` 语义字段（见 gen-ai-span-mapper）。
 * 仅在 OTEL_SEMCONV=agentlens 时才被 trace-provider 装配，默认（codebuddy）完全不介入。
 *
 * 过滤约定：`span.type=model_request` 是模型调用的 HTTP 请求辅助 span（记 http.* 元数据），
 * 与真正承载 LLM 推理的 `model_stream` 成对出现。上报到 agentLens 时若两者都保留，会导致
 * LLM 调用次数、token、TTFT 等指标被重复统计，故在此直接过滤掉 `model_request`，
 * 只上报 `model_stream`。该过滤仅作用于 agentlens 语义链路，默认 codebuddy 链路不受影响。
 *
 * 稳定性约定（见 docs/agentlens-genai-semconv/README.md）：
 * - fail-open：单个 span 映射失败则原样透传该 span，整批映射抛错则整批原样透传，
 *   绝不因语义映射失败而丢 span 或阻断导出。
 * - 不用 `Object.create(span)`（对 SDK 内部 #private 字段不安全），改用 Proxy 委托：
 *   只覆写 `attributes` / `name`，其余字段与方法（含依赖 private 字段的 `spanContext()`）
 *   一律回退到原 span，方法调用绑定回原对象，规避 private 访问报错，且对 SDK 字段变更零维护。
 *
 * 用法：new BatchSpanProcessor(new LoggingSpanExporter(new GenAiSemanticSpanExporter(otlp), logger))
 */
export declare class GenAiSemanticSpanExporter implements SpanExporter {
    private readonly delegate;
    private readonly logger?;
    constructor(delegate: SpanExporter, logger?: Logger | undefined);
    export(spans: ReadableSpan[], resultCallback: (result: ExportResult) => void): void;
    /**
     * 过滤掉 span.type=model_request 的 span，避免 agentLens 侧 LLM 指标重复统计。
     * fail-open：读取 span.type 出错时保留该 span，绝不因过滤逻辑丢 span。
     */
    private filterModelRequest;
    private mapOne;
    /**
     * Proxy 覆写 attributes / name，其余委托原 span。
     * 方法（如 spanContext()）绑定回原 span，确保内部 private 字段访问安全。
     */
    private wrap;
    shutdown(): Promise<void>;
    forceFlush(): Promise<void>;
}
