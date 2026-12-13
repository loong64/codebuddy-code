import type { Event } from '@celljs/core';
import type { ManagedOtelConfig, ProductConfiguration } from '../../../../product/lib/common/index.js';
import * as OTApi from '@opentelemetry/api';
import type { ExportResult } from '@opentelemetry/core';
import * as OTResources from '@opentelemetry/resources';
import * as OTTraceBase from '@opentelemetry/sdk-trace-base';
export type { ExportResult } from '@opentelemetry/core';
export type RootSpan = Span;
export type Attributes = OTApi.Attributes;
export type ResourceAttributes = OTResources.ResourceAttributes;
export type SpanContext = OTApi.SpanContext;
export type AttributeValue = OTApi.AttributeValue;
export type Exception = OTApi.Exception;
export type TimeInput = OTApi.TimeInput;
export type SpanOptions = OTApi.SpanOptions;
export type Context = OTApi.Context;
export type Tracer = OTApi.Tracer;
export type SpanProcessor = OTTraceBase.SpanProcessor;
export type ManagedOtelResolution = {
    kind: 'unmanaged';
} | {
    kind: 'managed';
    config: ManagedOtelConfig;
} | {
    kind: 'unavailable';
    version: number;
};
export declare const ManagedOtelConfigSource: unique symbol;
export interface ManagedOtelConfigSource {
    resolve(configuration: ProductConfiguration): Promise<ManagedOtelResolution>;
    /** Identity scope that owns the currently applied configuration, when identity-scoped. */
    currentIdentityKey?(): string | undefined;
    /** Apply/revoke the in-memory managed state synchronously before publishing a change. */
    readonly onDidChange: Event<void>;
}
export declare const TraceService: unique symbol;
export interface TraceService {
    /**
     * 获取当前活跃的 tracer
     * 主要用于某些情况下第三方库 ({@link https://ai-sdk.dev/docs/ai-sdk-core/telemetry}) 需要获取当前 tracer
     * */
    get activeTracer(): Tracer;
    /** 重启服务，如切换用户后需要重启以获取最新的用户信息 */
    restart(options?: InitOptions): Promise<void>;
    /** 关闭服务 */
    shutdown(): Promise<void>;
    /** Primary exports only; discarded managed batches and Galileo are excluded. */
    setExportResultListener?(listener?: (result: ExportResult) => void): void;
    /** 主动推送数据 */
    forceFlush(): Promise<void>;
    /** 初始化服务 */
    init(options?: InitOptions): Promise<void>;
    ensureInitialized(options?: InitOptions): Promise<void>;
    /** 发起一个链路追踪 */
    startTrace(traceName: string, traceId?: string, spanOptions?: SpanOptions, parentSpanId?: string): RootSpan;
    /** 从完整的 OpenTelemetry parent Context 发起一个新的本地根 span */
    startTraceFromContext(traceName: string, parentContext: Context, spanOptions?: SpanOptions): RootSpan;
    /** 通过 trace id 获取已经存在的 trace */
    getTrace(traceId: string): Trace | undefined;
}
export interface InitOptions {
    serviceName?: string;
    serviceVersion?: string;
    ownProvider?: boolean;
    /** Opt-in for a query-isolated host to use enterprise-managed OTEL without changing provider ownership. */
    allowManagedOtel?: boolean;
    /** Current query identity; a mismatch with the applied source scope drops new spans instead of cross-exporting. */
    managedOtelScope?: () => string | undefined;
    /**
     * 换掉旧 TracerProvider 之前的同步检查点（genie#113158）。
     *
     * 返回 true 时整个 init 放弃，旧 provider 原样保留——调用方据此把这次
     * re-init 推迟到安全时机。init 在此之前有多个 await（waitConfiguration /
     * 动态 import / buildSpanExporter），调用方自己的前置检查无法覆盖这段窗口；
     * 本回调与 shutdown 之间没有 await，因此不存在 check-then-act 竞态。
     */
    shouldSkipProviderSwap?: () => boolean;
}
export declare const ResourcesProvider: unique symbol;
export interface ResourcesProvider {
    /** 提供服务初始化时注册的信息，如用户信息等 */
    provide(): Promise<ResourceAttributes>;
}
export declare const TracerProvider: unique symbol;
export interface TracerProvider {
    getTracer(): Tracer;
    getAppliedManagedKey?(): string | undefined;
    setExportResultListener?(listener?: (result: ExportResult) => void): void;
    shutdown(): Promise<void>;
    forceFlush(): Promise<void>;
    init(options?: InitOptions): Promise<void>;
    createTrace(traceId?: string, parentSpanId?: string): Trace;
    createTraceFromContext(parentContext: Context): Trace;
    /**
     * 注册额外 SpanProcessor。相同实例对同一 provider 只挂载一次；
     * 未显式传 provider 时会用于当前及后续自建/global provider。
     */
    attachSpanProcessor(spanProcessor: SpanProcessor, provider?: unknown): boolean;
    /**
     * 模式 A（Galileo 全局 provider）双报：把指向自建 primary OTLP 后端的 SpanProcessor
     * 挂到 Galileo 注册的全局 TracerProvider 上，实现「同一 span 同时上报伽利略 + 自建后端」。
     * 由 GalileoService 在 SDK 就绪、抓到真实 provider 句柄后传入触发；无 primary endpoint 时静默跳过。
     */
    attachPrimaryProcessorToGlobalProvider?(globalProvider: unknown): Promise<void>;
}
/**
 * 给 OTLP exporter 注入 HTTPS_PROXY/HTTP_PROXY 代理 agent 的可选钩子。
 *
 * 仅在 Node 运行时由 `node/` 层提供具体实现（依赖 `https-proxy-agent`），
 * common/ 层不直接 require 该包，避免 webpack 把 net/tls 拉进 browser bundle。
 *
 * exporter 类型在协议层放成 unknown，由实现侧自行约束为
 * `OTLPExporterNodeBase`，避免协议文件引入 OTel exporter 类型。
 */
export declare const OtlpProxyAgentInjector: unique symbol;
export interface OtlpProxyAgentInjector {
    /**
     * 若进程检测到代理 env，则给 exporter 装上 proxy agent。
     * 失败应只 throw / log，不阻塞 tracing 初始化。
     */
    attachIfNeeded(exporter: unknown, url: string): void;
}
export interface Trace {
    get traceId(): string;
    get span(): RootSpan;
    /** 开始一个全新的链路追踪，返回整个链路的根结点 */
    startSpan(name: string, options?: SpanOptions, parentSpanId?: string): RootSpan;
    /** 从完整的 OpenTelemetry parent Context 开始一个新的本地根 span */
    startSpanFromContext(name: string, parentContext: Context, options?: SpanOptions): RootSpan;
}
export interface Span {
    /** 获取 traceId */
    get traceId(): string;
    /** 获取 span 相关的信息用于 http 请求头 */
    get requestHeaders(): Record<string, string>;
    /** 获取包含当前 span、tracestate 与 baggage 的完整 OpenTelemetry Context */
    get otelContext(): Context;
    /** 开始一个子链路 */
    startSpan(name: string, options?: SpanOptions): Span;
    /** 设置当前 span 状态为 UNSET 并且结束追踪 */
    markAsUnset(time?: TimeInput): void;
    /** 设置当前 span 状态为 FAILED 并且结束追踪 */
    markAsFailed(exception?: Exception, time?: TimeInput): void;
    /** 设置当前 span 状态为 SUCCESSFUL 并且结束追踪 */
    markAsSuccessful(time?: TimeInput): void;
    /** 设置当前 span 的 traceId */
    setTraceId(traceId: string): void;
    /** 在当前 span 的关键链路上添加一个事件标记 */
    addEvent(name: string, attributes?: Attributes): void;
    /** 为当前链路添加属性 */
    setAttributes(attributes: Attributes): void;
    /** Enterprise-only capture; never changes the span observed by shared exporters. */
    setPrimaryAttributes?(attributes: Attributes): void;
    addPrimaryEvent?(name: string, attributes?: Attributes): void;
    /** 记录异常 */
    recordException(exception: Exception, time?: TimeInput): void;
}
