import { Logger, Provider } from '@celljs/core';
import { ProductManager } from '../../../../product/lib/common/index.js';
import type { ExportResult } from '@opentelemetry/core';
import type { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-proto';
import type { BasicTracerProvider, SpanExporter, SpanProcessor } from '@opentelemetry/sdk-trace-base';
import type { DeterministicIdGenerator } from './deterministic-id-generator.js';
import { OtelTraceEnv } from './otel-env.js';
import { Context, InitOptions, ManagedOtelConfigSource, OtlpProxyAgentInjector, ResourceAttributes, ResourcesProvider, Trace, Tracer, TracerProvider } from './trace-protocol.js';
/**
 * primary OTLP 通道的默认攒批周期。OTel 默认 5s 会把会话期间的 span 切成 1~4 个一批的
 * 小请求（#143362）。每轮 Stop 仍会 forceFlush，本轮 span 不受该周期影响；周期只决定
 * 轮间零散 span 的合并窗口。
 */
export declare const PRIMARY_BSP_SCHEDULED_DELAY_MS = 30000;
/**
 * 解析 primary BatchSpanProcessor 的攒批周期。优先级：
 * env `OTEL_BSP_SCHEDULE_DELAY`（返回 undefined，交给 OTel 自己读）> 产品下发 > 默认 30s。
 * 产品下发值钳制在 [1s, 120s]，非法值回落默认。
 */
export declare function resolvePrimaryScheduledDelayMillis(productValue: unknown, env?: NodeJS.ProcessEnv): number | undefined;
interface SpanProcessorTarget {
    addSpanProcessor(spanProcessor: SpanProcessor): void;
}
export declare class TracerProviderImpl implements TracerProvider {
    protected readonly logger: Logger;
    protected readonly productManager: ProductManager;
    protected readonly resourcesProviders: Provider<ResourcesProvider>;
    protected readonly proxyInjector?: OtlpProxyAgentInjector;
    protected readonly managedSource?: ManagedOtelConfigSource;
    private sourceSubscription?;
    private sourceSequence;
    private lifecycle;
    private active;
    private globalTarget?;
    private primaryProcessorAttachments;
    private currentManagedScope?;
    private appliedManagedScope?;
    private appliedManagedKey;
    private exportResultListener?;
    setExportResultListener(listener?: (result: ExportResult) => void): void;
    getAppliedManagedKey(): string | undefined;
    private resolveManaged;
    private resolveInitializationConfiguration;
    private subscribeManagedSource;
    protected path: string;
    protected tracer: Tracer;
    protected provider: BasicTracerProvider | undefined;
    protected useGlobalProvider: boolean;
    /** 当前自建 provider 是否为 Galileo 路径下仅发往企业的专用 provider（未注册为全局）。 */
    private enterpriseOnlyProvider;
    protected idGenerator: DeterministicIdGenerator;
    protected readonly additionalSpanProcessors: Set<SpanProcessor>;
    protected readonly attachedSpanProcessors: WeakMap<object, Set<SpanProcessor>>;
    protected readonly primaryProcessorProviders: WeakSet<object>;
    /** 上次成功 init 的配置指纹，用于跳过配置未变时的重复重建（#143362）。 */
    protected lastInitFingerprint: string | undefined;
    forceFlush(): Promise<void>;
    shutdown(): Promise<void>;
    createTrace(traceId?: string, parentSpanId?: string): Trace;
    createTraceFromContext(parentContext: Context): Trace;
    attachSpanProcessor(spanProcessor: SpanProcessor, provider?: unknown): boolean;
    init(options?: InitOptions): Promise<void>;
    /**
     * 计算 init 配置指纹，用于跳过配置未变时的重复重建（#143362）。
     * 只取影响 exporter / provider 装配的输入；对 headers 做 key 排序以保证
     * 对象字面量顺序不影响指纹。
     */
    protected computeInitFingerprint(input: {
        productEnabled: boolean;
        galileoEnabled: boolean;
        enabledByEnv: boolean;
        exporter?: string;
        endpoint: string | undefined;
        productUrl: string | undefined;
        productHeaders: Record<string, string> | undefined;
        envEndpoint: string | undefined;
        envHeaders: Record<string, string> | undefined;
        envSemconv: string;
        envResourceAttributes: Record<string, string> | undefined;
        serviceName: string;
        serviceVersion: string;
        ownProvider: boolean;
        galileoTracesUrl: string | undefined;
        galileoTarget: string | undefined;
        galileoNamespace: string | undefined;
        scheduledDelayMillis?: number;
        resources: ResourceAttributes | undefined;
        managedKey?: string;
        enterpriseOnly?: boolean;
    }): string;
    protected getGlobalProviderDelegate(): {
        forceFlush?: () => Promise<void>;
    } | undefined;
    protected resolveSpanProcessorTarget(provider: unknown): (SpanProcessorTarget & object) | undefined;
    protected attachSpanProcessorToProvider(provider: unknown, spanProcessor: SpanProcessor): boolean;
    protected attachRegisteredSpanProcessors(provider: unknown): void;
    protected markSpanProcessorsAttached(provider: unknown, spanProcessors: Iterable<SpanProcessor>): void;
    private getAttachedSpanProcessors;
    /**
     * 模式 A 双报：在 Galileo 全局 provider 上追加一路指向自建 primary 后端的
     * BatchSpanProcessor。同一 provider 多 processor → 同一 span 双发，traceId/spanId 一致。
     * primary endpoint 解析复用 buildSpanExporter（env > product）；解析不到则静默跳过。
     * 退出 flush/shutdown 由 provider 自身遍历所有 processor 覆盖，无需额外处理。
     */
    attachPrimaryProcessorToGlobalProvider(globalProvider: unknown): Promise<void>;
    private attachPrimaryProcessorToTarget;
    protected buildSpanProcessors(primaryExporter: SpanExporter, scheduledDelayMillis?: number, key?: string): Promise<SpanProcessor[]>;
    private buildCurrentPrimaryDelegate;
    private wrapPrimary;
    /** primary 通道：托管时固定企业批处理参数；未托管沿用 main 的攒批周期（undefined 时由 OTel 读 env）。 */
    private createPrimaryProcessor;
    /**
     * 决定使用哪种 SpanExporter。
     * - `OTEL_TRACES_EXPORTER=none`：返回 undefined，调用方跳过初始化。
     * - `OTEL_TRACES_EXPORTER=console`：返回 ConsoleSpanExporter，便于本地调试。
     * - 其他情况（默认 otlp）：构建 OTLPTraceExporter，url/headers 优先取 env。
     *   若进程检测到 `HTTPS_PROXY` / `HTTP_PROXY` / `OTEL_EXPORTER_OTLP_PROXY_URL`，
     *   会给 exporter 注入 proxy agent，让 OTel 流量也能被本地抓包工具捕获到。
     */
    protected buildSpanExporter(env: OtelTraceEnv, productUrl: string | undefined, productEndpoint: string | undefined, productHeaders: Record<string, string> | undefined): Promise<SpanExporter | undefined>;
    /**
     * OTEL_SEMCONV=agentlens 时，用 GenAiSemanticSpanExporter 包一层，
     * 导出前把中性 `llm.*` 映射为 `gen_ai.*`（见 gen-ai-span-mapper）。
     *
     * 仅包裹 primary exporter —— buildSpanExporter 的两个调用点（init 主链路、
     * attachPrimaryProcessorToGlobalProvider 的 Galileo 双报 primary）都经由此函数，
     * 故两处一致生效；galileo exporter 已移除，trace 统一走 primary exporter。
     * 默认（codebuddy）原样返回，对现网零介入、零开销。
     */
    protected wrapWithGenAiSemconv(exporter: SpanExporter, env: OtelTraceEnv): SpanExporter;
    /**
     * 若环境变量声明了 HTTP/HTTPS 代理，给 OTLPTraceExporter 装上 proxy agent。
     * @opentelemetry/exporter-trace-otlp-proto 默认用原生 https.request，不读
     * `HTTPS_PROXY`，所以即便用户机器上其他流量都走代理（被抓包工具看到），
     * OTel 流量仍会直连，与"我的请求都能抓到，唯独 trace 抓不到"现象一致。
     *
     * 这里在保留原生路径的前提下做最小侵入：构造完 exporter 后直接覆盖其
     * `agent` 字段（OTLPExporterNodeBase 内部的 sendWithHttp 会读这个字段）。
     * 失败时只打 warn，不中断 tracing 初始化。
     */
    protected attachProxyAgentIfNeeded(exporter: OTLPTraceExporter, url: string): void;
    getTracer(): Tracer;
    protected collectResources(): Promise<ResourceAttributes>;
}
export {};
