import { Event } from '@celljs/core';
import { DeploymentType } from '../../../../product/lib/common/index.js';
import { EventPayloadMapping, Events } from './types/index.js';
export declare const EventService: unique symbol;
export interface EventService {
    readonly onReport: Event<EventPayload>;
    /**
     *
     * @param code 事件名
     * @param event 自定义参数
     * @param options 参数选项
     */
    report<K extends keyof EventPayloadMapping>(code: K, event: EventPayloadMapping[K], options?: EventOptions): Promise<void>;
    /**
     * 同步上报：与 report 相同的处理流程（processor enrichment + HTTP send），
     * 但错误直接向上传播（不 catch），调用方可据此阻塞操作。
     *
     * 用于需要"上报成功才放行"的高风险场景（如完全放开、沙盒外删除确认）。
     *
     * @param code 事件名
     * @param event 自定义参数
     * @throws 上报失败时抛出错误（网络超时、服务端错误等）
     */
    reportSync<K extends keyof EventPayloadMapping>(code: K, event: EventPayloadMapping[K]): Promise<void>;
    /**
     * 用 sentinel probe 跑一遍 processor 管线，返回当前公共字段快照；
     * 不发送、不进上报队列。供 `wb.telemetry.commonFields()` 之类的只读探测场景使用。
     *
     * processor 超时（3s）或抛错时返回空对象，永不抛错。
     */
    collectCommonFields(): Promise<Partial<CommonEventPayload>>;
}
export interface EventOptions {
    /**
     * 是否立即上报
     * 默认会进行批量上报
     */
    immediate?: boolean;
    /**
     * 本次上报附加的 HTTP 请求头（覆盖/追加到默认 headers 之上）。
     *
     * 注意：上报是批量的，请求头是请求级而非事件级。为避免把附加 header
     * 打到同批次的其他事件上，设置本字段的事件会按 header 分组合批——
     * 相同 header 的事件走同一次上报，与无 header 的默认批次分开发送，
     * 但共用同一个 2s 批量定时器，保留批量上报特性。
     */
    headers?: Record<string, string>;
    /**
     * 是否在 processor 注入之后、发送之前剔除 `env` 对象字段。
     *
     * 用于后端 schema 将 `env` 定义为 string（而非通道默认的对象）的事件，
     * 避免 processor 自动注入的 env 对象导致后端反序列化失败。此类事件应改用
     * 自身 payload 里的字符串字段（如 runEnv）承载环境信息。
     */
    stripEnv?: boolean;
}
export declare const EventProcessor: unique symbol;
export interface EventProcessor {
    process(context: EventProcessContext): Promise<void>;
}
/**
 * 事件传输层抽象
 *
 * 默认 {@link EventService} 通过 `RestOperations` 发送事件。
 * 如需在特定环境（如 Node.js + 开发代理抓包）替换传输实现，
 * 可提供 {@link EventTransport} 组件；{@link EventTransport.accepts}
 * 返回 `true` 时使用 {@link EventTransport.send} 代替默认的 HTTP 发送。
 *
 * 注意：
 * - Node-only 依赖（如 axios、https-proxy-agent）的实现**必须**放在 `node/` 层，
 *   禁止通过 common barrel 再次导出，避免被浏览器目标的 webpack 静态扫入 bundle。
 * - `ModelEventServiceImpl` 继承自 `StandardEventService` 并复用同一 `send()`，
 *   注册一个 `EventTransport` 会同时接管标准上报与模型上报；若未来需按事件/URL 分流，
 *   再扩展 {@link EventTransport.send} 签名（如增加 context 参数）。
 */
export declare const EventTransport: unique symbol;
export interface EventTransport {
    /**
     * 是否接管本次发送。
     *
     * 返回 `false` 时 {@link EventService} 回退到默认实现（走 `RestOperations`）。
     */
    accepts(url: string): boolean;
    /**
     * 发送一批事件。
     *
     * @param url     目标 URL（已由 {@link EventService} 解析完成）。
     * @param events  本次要上报的事件负载。
     * @param headers 完整的 HTTP 请求头，已包含 `Content-Type` 等必需项，
     *                实现**必须原样透传**，无需再添加或覆盖。
     */
    send(url: string, events: EventPayload[], headers: Record<string, string>): Promise<void>;
}
/**
 * 上报请求的额外 HTTP 头提供者（可选扩展点）。
 *
 * 默认 {@link EventService.getHeaders} 只从 product config 的
 * `telemetry.report.standard.headers` 取头。某些运行环境需要为上报请求补充
 * 鉴权头（如 `Authorization` / `X-Enterprise-Id` / `X-Tenant-Id`），但该环境
 * 的 HTTP 鉴权拦截器不生效或没有可用的登录态（典型：WorkBuddy Desktop 主进程
 * 的 host-only 容器，auth session 真身在 daemon 进程）。
 *
 * 注册本组件后，其返回的头会与 config headers 合并（config 优先级更低，
 * provider 的头可覆盖同名项）。未注册时行为与之前完全一致（零副作用）。
 *
 * 注意：实现应容忍未登录/未就绪场景，返回 `undefined` 或空对象即可。
 */
export declare const EventExtraHeadersProvider: unique symbol;
export interface EventExtraHeadersProvider {
    provide(): Promise<Record<string, string> | undefined> | Record<string, string> | undefined;
}
export interface EventProcessContext {
    code: string;
    event: Partial<EventPayload>;
}
export interface EventMetadata {
    /** 事件码 */
    eventCode: Events;
    /** 发起上报的时间戳 */
    timestamp: number;
    /** 发起上报和真正上报的时间间隔（单位：毫秒） */
    reportDelay: number;
    /** 临时字段，引用的文件的路径，用于获取源代码相关信息，获取后会删除 */
    fileUri?: string;
}
export interface HostIDEEventPayload {
    /** 编辑器名（web 不适用） */
    ideName?: string;
    /** 编辑器类型，目前有 vscode、jetbrains、vim，可通过 process.env.ACC_IDE_TYPE 自定义（web 不适用） */
    ideType?: string;
    /** 二级归属标识：发起本次请求的功能模块 / 业务入口，用于在 ideType 之下再细分归属 */
    featureModule?: string;
    /** 编辑器机器码，vscode.env.machineId > require('node-machine-id').machineIdSync() > crypto.randomUUID()，非 VSCode 编辑器跳过 env 取值 */
    machineId: string;
    /** 编辑器会话码，vscode.env.sessionId > crypto.randomUUID()，非 VSCode 编辑器跳过 env 取值 */
    sessionId: string;
    /** 编辑器版本（web 不适用） */
    ideVersion?: string;
    /** 下载渠道（如：official, partner, custom 等） */
    downloadChannel?: string;
}
export interface OSEventPayload {
    /** 操作系统 */
    os: string;
    /** 操作系统架构（web 不适用） */
    arch?: string;
    /** 操作系统版本 */
    osVersion: string;
    /** CPU 型号，如 "Intel Core i7-12700K"（web 不适用） */
    cpuModel?: string;
    /** CPU 核心数（web 不适用） */
    cpuCores?: number;
    /** GPU 型号，如 "Intel(R) UHD Graphics 770"（桌面端探测成功后上报） */
    gpuModel?: string;
    /** 物理内存大小（单位：GB，取整，web 不适用） */
    memorySize?: number;
}
/**
 * 用于模型上报
 */
export interface ENVEventPayload extends Partial<OSEventPayload> {
    /** {@link HostIDEEventPayload.ideName} */
    host?: string;
    /** {@link ExtensionEventPayload.extName} */
    productName?: string;
    /** {@link ExtensionEventPayload.extVersion} */
    productVersion?: string;
}
export interface VCSEventPayload {
    /** 源代码管理工具类型（web 不适用） */
    vcsType: string;
    /** 源代码远端仓库地址（web 不适用） */
    vcsRepo: string;
    /** 源代码本地分支（web 不适用） */
    vcsBranchName: string;
    /** 源代码最新的 commit id（web 不适用） */
    vcsRevId: string;
}
export interface ExtensionEventPayload {
    /** 插件名（web 不适用） */
    extName?: string;
    /** 插件版本（web 不适用） */
    extVersion?: string;
}
export interface UserinfoEventPayload {
    /** 用户 ID，没有登录时为空 */
    userId?: string;
    /** 用户英文名，没有登录时为空 */
    username?: string;
    /** 用户昵称，没有登录时为空 */
    userNickname?: string;
    /** 企业 ID，旗舰版和专享版才有值 */
    enterpriseId?: string;
    /** 租户 ID */
    tenantId?: string;
    /** 组织架构信息 */
    enterprise?: string;
}
export interface EXPEventPayload {
    /** 实验流量标识，目前为空 */
    expKeys?: string;
    /** 云端配置信息 */
    expParams?: string;
}
export interface ProductEventPayload {
    /** 枚举值 SaaS、Cloud-Hosted、Self-Hosted */
    product: DeploymentType;
    /** 构建时间戳 */
    releaseDate?: number;
    /** 构建的 Commit ID */
    commit?: string;
}
export interface UserAgentEventPayload {
    /** 用户代理字符串浏览器 UA(仅 web 适用)*/
    userAgent?: string;
}
export interface IDELifecycleEventPayload {
    /** IDE 专用，每次打开工程的唯一生命周期 ID*/
    traceId?: string;
}
/**
 * 跨埋点系统 join key（PR2 新增）
 *
 * WorkBuddy Desktop 同时上报到 `/v2/report` 和大同（datong）两套系统。为了
 * 支持后台 BI 在两套日志间做漏斗分析，每条 `/v2/report` 事件可以携带一个
 * `datongSessionId`（即 datong `dt_app_sessionid`），与 datong 端事件按
 * `sessionId == datongSessionId` 关联。
 *
 * 字段为可选 —— 仅 WorkBuddy Desktop 注入；其它产品（VSCode 插件、Web、CLI）
 * 不消费 datong 通道，该字段始终为 undefined。详见
 * `apps/workbuddy-desktop/src/main/telemetry/datong-session-id-processor.ts`。
 */
export interface DatongJoinKeyEventPayload {
    /** datong 应用会话 ID（dt_app_sessionid），用于跨埋点系统关联 */
    datongSessionId?: string;
}
/**
 * 客户端公网 IP（仅海外版上报）
 *
 * 海外版需要按用户所在国家分析数据。客户端启动时通过外部 IP echo 服务
 * （如 `https://api.ipify.org`）异步探测一次出口 IP，缓存到内存，附带在
 * 每条上报事件上由后台落表。
 *
 * - 仅海外版打包（`product.isOversea === true`）启用；国内版始终 undefined。
 * - 探测失败、未就绪、未启用时该字段缺省，不阻塞主上报流程。
 * - Web / Cloud 直连上报可在 provider 层补齐该字段。
 *
 * 详见 `packages/telemetry/src/node/event/client-ip-detector.ts`。
 */
export interface ClientIpEventPayload {
    /** 客户端公网出口 IP（仅海外版） */
    clientIp?: string;
}
export interface TimezoneEventPayload {
    /** 客户端 IANA 时区，如 Asia/Shanghai、America/New_York */
    timezone?: string;
}
/**
 * QIMEI36 通用身份 ID。
 *
 * 字段名按埋点规范固定为 `qimei36`。接入端启动期异步获取并缓存，telemetry
 * processor 在每条事件上同步读取缓存并注入该字段；未配置或未就绪时缺省。
 */
export interface QimeiEventPayload {
    /** QIMEI36 通用身份 ID */
    qimei36?: string;
}
/**
 * Buddy 应用归属（WorkBuddy）
 *
 * 用户切到某个 Buddy 应用后，该期间产生的所有事件都带上归属信息，BI 可按
 * Buddy 维度切分全量数据，不需要每个埋点点位单独传。
 *
 * 取值口径与存量 `buddyapp_*` 事件的 `elementId` / `elementName` 一致：
 * `buddyId` 优先取 OAuth `applicationId`，缺失时回落 `templateId`；
 * `buddyName` 取 `templateName`。
 *
 * 通用版（未切换到任何 Buddy 应用）上报空串，`buddyId === ''` 即通用版。
 *
 * 注入方式为兜底：事件 payload 已显式带值时不覆盖，供会话内事件按会话固化的
 * `buddyAppSnapshot` 归属（历史会话续聊时全局选中态可能已经变了）。
 */
export interface BuddyEventPayload {
    /** Buddy 应用 ID；通用版为空串 */
    buddyId?: string;
    /** Buddy 应用名称；通用版为空串 */
    buddyName?: string;
}
export interface OneIdEventPayload {
    /** Buddy One 体系用户 ID */
    oneId?: string;
}
/**
 * 客户端运行时状态（本地配置 + 电源状态 + 开机自启）。
 *
 * - `clientOpenedAtLogin` / `clientAutoLaunchSource` 经 `ClientStateEventProcessor` 注入 `/v2/report`；
 * - `clientSettings` / `clientHardware` 仅走伽利略/Aegis 通道（`user-settings-telemetry-hub` → Aegis），
 *   不写入 `/v2/report`（ClickHouse `otel.events`）。
 */
export interface ClientStateEventPayload {
    /** 本次进程是否由操作系统开机自启拉起（true=开机自启，false=手动打开） */
    clientOpenedAtLogin?: boolean;
    /** 本次开机自启来源：`default`（安装默认）/ `manual`（用户手动开启）/ `unknown`（老版本无参兜底）；手动打开时不上报 */
    clientAutoLaunchSource?: string;
    /** 全量低基数用户设置白名单紧凑 JSON 字符串（预序列化 O(1)，<=3072B） */
    clientSettings?: string;
    /** 硬件规格与运行时状态紧凑 JSON（含 cpuCores / memoryTotalGb / displayCount / powerState / onBattery / displayAsleep / thermalState / enabledSkillCount / enabledMcpCount，<=512B） */
    clientHardware?: string;
}
export type CommonEventPayload = HostIDEEventPayload & OSEventPayload & VCSEventPayload & ExtensionEventPayload & ProductEventPayload & EXPEventPayload & UserinfoEventPayload & UserAgentEventPayload & IDELifecycleEventPayload & DatongJoinKeyEventPayload & ClientIpEventPayload & TimezoneEventPayload & QimeiEventPayload & BuddyEventPayload & OneIdEventPayload & ClientStateEventPayload;
export type EventPayload = EventMetadata & CommonEventPayload & {
    [K in keyof EventPayloadMapping]?: EventPayloadMapping[K];
} & {
    env?: ENVEventPayload;
};
/**
 * 模型相关数据上报服务
 * 主要用于模型侧数据监控
 */
export declare const ModelEventService: unique symbol;
export declare const ModelEventProcessor: unique symbol;
