import { Application, ApplicationLifecycle, Emitter, Provider, RunOnceScheduler } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { ProductManager, TelemetryEndpoint } from '../../../../product/lib/common/index.js';
import { Logger } from '../logger/index.js';
import { CommonEventPayload, EventExtraHeadersProvider, EventOptions, EventPayload, EventProcessContext, EventProcessor, EventService, EventTransport } from './event-protocol.js';
import { EventPayloadMapping } from './types/index.js';
export declare const FIRE_DELAY: number;
export declare class StandardEventService implements EventService, ApplicationLifecycle<Application> {
    protected readonly onReportEmitter: Emitter<EventPayload>;
    readonly onReport: import("@celljs/core").Event<EventPayload>;
    protected readonly restOperations: RestOperations;
    protected readonly productManager: ProductManager;
    protected readonly processors: Provider<EventProcessor>;
    protected readonly logger: Logger;
    protected readonly transport?: EventTransport;
    protected path: string;
    /** ModelEventService 使用另一套表结构，不能套用 `/v2/report` 的数值列规则。 */
    protected get shouldNormalizeV2ReportIntegerFields(): boolean;
    /**
     * 惰性解析额外请求头 provider。
     *
     * 不用 @Autowired 字段：EventService 自身是 @Component(ApplicationLifecycle)，
     * 会在 application.start() 阶段被实例化，此时字段注入已定格。若外部（如
     * WorkBuddy Desktop bootstrap）在 start 之后才 rebind EventExtraHeadersProvider，
     * 字段注入拿不到新绑定。改为每次 getHeaders() 时从容器动态解析，确保后续
     * rebind 生效（"构造时无、后续补充"）。未绑定时返回 undefined，零副作用。
     */
    protected resolveExtraHeadersProvider(): EventExtraHeadersProvider | undefined;
    protected getConfiguration(): Promise<TelemetryEndpoint | undefined>;
    protected getUrl(): Promise<string | undefined>;
    protected getHeaders(): Promise<Record<string, string> | undefined>;
    protected runOnceScheduler: RunOnceScheduler;
    protected events: EventPayload[];
    /**
     * 携带专属 header 的事件按 header 分组的批次容器。
     * key 为 header 的稳定序列化结果，value 为 { headers, events }。
     * 同一组 header 的事件合批，与无 header 的默认批次（{@link events}）互不干扰，
     * 但共用同一个 2s 定时器一起 flush，保留批量上报特性。
     */
    protected headeredBatches: Map<string, {
        headers: Record<string, string>;
        events: EventPayload[];
    }>;
    initialize(): Promise<void>;
    protected doInitialize(): Promise<void>;
    onStop(): void;
    report<K extends keyof EventPayloadMapping>(code: K, event: EventPayloadMapping[K], options?: EventOptions): Promise<void>;
    reportSync<K extends keyof EventPayloadMapping>(code: K, event: EventPayloadMapping[K]): Promise<void>;
    /**
     * 把事件上的用户 IP 载体并入本次上报的请求头。
     *
     * 载体无论是否有效都从 payload 删除，避免泄漏进上报 body。校验未通过视为没有。
     * 调用方显式传入的 `X-Forwarded-For` 优先，不被覆盖。
     */
    protected mergeForwardedForHeader(payload: Partial<EventPayload>, headers: Record<string, string> | undefined): Record<string, string> | undefined;
    /** sentinel code：仅用于 collectCommonFields 的探测 payload，永不真正上报。 */
    protected static readonly COMMON_FIELDS_PROBE_CODE = "__common_fields_probe__";
    collectCommonFields(): Promise<Partial<CommonEventPayload>>;
    /**
     * 防御性剔除 EventMetadata 结构字段：processor 不应该写这些字段，
     * 但万一有历史 processor 误写，这里统一兜底不让它们泄漏出去。
     */
    protected stripEventMetadataFields(payload: Partial<EventPayload>): Partial<CommonEventPayload>;
    /**
     * 生成 header 的稳定 key（key 按字母序排序），用于把相同 header 的事件归入同一批次。
     */
    protected buildHeaderKey(headers: Record<string, string>): string;
    protected fireBatch(): void;
    protected send(events: EventPayload[], extraHeaders?: Record<string, string>): Promise<void>;
    /**
     * Same as send() but errors propagate to caller instead of being swallowed.
     * Used by reportSync() to allow callers to block on failure.
     */
    protected sendSync(events: EventPayload[], extraHeaders?: Record<string, string>): Promise<void>;
    protected runProcessorsWithTimeout(context: EventProcessContext): Promise<void>;
    protected runProcessors(context: EventProcessContext): Promise<void>;
    protected checkIfEnabled(): Promise<boolean>;
    protected computeReportDelay(events: EventPayload[]): void;
    protected prepareEvents(events: EventPayload[]): void;
}
