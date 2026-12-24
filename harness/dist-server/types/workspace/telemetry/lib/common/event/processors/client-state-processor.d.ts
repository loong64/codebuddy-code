import { Logger } from '../../logger/index.js';
import { EventProcessContext, EventProcessor } from '../event-protocol.js';
/**
 * 客户端运行时状态的只读快照来源。
 *
 * 由宿主（Desktop composition root）注入：内部**只持有内存快照，不做任何 I/O、
 * 不加锁**，因为本 processor 位于 `/v2/report` 2s 批量上报与 Aegis 全埋点公共字段链路上，
 * 任何阻塞都会拖慢整批事件。
 *
 * 取不到时返回 `undefined`，processor 直接跳过（不写空串占位）——空串在 CK 里
 * 与"确实为 off"无法区分，会让分层分析得出错误结论。
 */
export interface ClientStateSnapshot {
    /** 电源状态：`active` / `locked` / `suspended` */
    readonly powerState?: 'active' | 'locked' | 'suspended';
    /** 持久电源模式：`off` / `allow-display-sleep` / `keep-display-on` */
    readonly preventSleepMode?: string;
    /** 是否开启"息屏运行"（有任务时阻止休眠）。这是用户最常问的配置项。 */
    readonly preventSleepWhileRunning?: boolean;
    /** 沙盒模式枚举码 */
    readonly sandboxMode?: string;
    /** 代理模式枚举码 */
    readonly proxyMode?: string;
    /** 本地配置版本号，任何配置变更 +1 */
    readonly configVersion?: number;
    /** 本次进程是否由操作系统开机自启拉起 */
    readonly openedAtLogin?: boolean;
    /** 本次开机自启来源（仅 openedAtLogin === true 时有效） */
    readonly autoLaunchSource?: 'default' | 'manual' | 'unknown';
    /** 预序列化的白名单用户设置紧凑 JSON 字符串（O(1) 引用读取，不在此层做 JSON.stringify） */
    readonly clientSettings?: string;
    /** 预序列化的硬件与运行时状态紧凑 JSON 字符串（O(1) 引用读取，<=512B） */
    readonly clientHardware?: string;
    /** 当前是否使用电池供电（true=电池，false=交流电） */
    readonly onBattery?: boolean;
    /** 电池电量百分比（0..100 整数；无电池台式机省略） */
    readonly batteryPercent?: number;
    /** 低电量二值标识（batteryPercent < 20；无电池省略） */
    readonly lowBattery?: boolean;
    /** 屏幕/笔记本是否处于息屏状态（true=全部显示器息屏，false=亮屏） */
    readonly displayAsleep?: boolean;
    /** 笔记本是否合盖（true=合盖，false=开盖；无合盖传感器台式机省略） */
    readonly lidClosed?: boolean;
    /** 系统散热/温控状态（nominal / fair / serious / critical） */
    readonly thermalState?: 'nominal' | 'fair' | 'serious' | 'critical';
    /** 预序列化的硬件静态规格与显示器拓扑紧凑 JSON（O(1) 引用读取，<=256B） */
    readonly hardwareProfile?: string;
    /** 已启用的 Skill 数量（Daemon 防抖统计） */
    readonly enabledSkillCount?: number;
    /** 已启用的 MCP 数量（Daemon 防抖统计） */
    readonly enabledMcpCount?: number;
}
export interface ClientStateProvider {
    /** 同步读取内存快照。实现方必须保证 O(1) 且无 I/O。 */
    getClientState(): ClientStateSnapshot | undefined;
}
/** 注入令牌（宿主侧 `@Component(CLIENT_STATE_PROVIDER)` 实现）。 */
export declare const CLIENT_STATE_PROVIDER: unique symbol;
/** `clientHardware` 单列 JSON 字节上限（含静态硬件画像 + 动态运行时状态，无 PII）。 */
export declare const MAX_CLIENT_HARDWARE_JSON_BYTES = 512;
/** `clientSettings` 单列 JSON 字节上限（与 ClickHouse `otel.events.clientSettings` 契约对齐）。 */
export declare const MAX_CLIENT_SETTINGS_JSON_BYTES = 3072;
/**
 * 伽利略 Aegis 通道 `clientHardware` 白名单事件集合（<= 512 B，#223808 / #224803 / #229371）。
 *
 * 成本治理与口径收敛：
 * - 硬件规格与资产计数单次会话内基本不变，电源/息屏/温控仅在快照与进页锚点等关键事件携带；
 * - 仅登记实际经过 Aegis 通道的事件，纯 `/v2/report`（CK）事件（如 `application_launch` /
 *   `automated_task_execute_result` / `agent_task_completed`）不在此处登记死白名单。
 */
export declare const CLIENT_HARDWARE_ALLOWLIST_EVENTS: ReadonlySet<string>;
export interface ClientHardwareRuntimeFields {
    readonly powerState?: string;
    readonly onBattery?: boolean;
    readonly batteryPercent?: number;
    readonly lowBattery?: boolean;
    readonly displayAsleep?: boolean;
    readonly lidClosed?: boolean;
    readonly thermalState?: string;
    readonly enabledSkillCount?: number;
    readonly enabledMcpCount?: number;
}
/**
 * 把客户端运行时环境（电源态、供电、电量、息屏、合盖、温控、已启用 Skill/MCP 数量）
 * 统一折叠进单列 `clientHardware` 紧凑 JSON（key 排序、<= 512 B），避免为低频运行态铺设独立宽表列。
 */
export declare function embedClientRuntimeInHardwareProfile(profile: string | undefined, runtime: ClientHardwareRuntimeFields | undefined): string | undefined;
/**
 * 在标准 `/v2/report` 事件及 `enrichEventPayload` / `collectCommonFields` 产出的公共字段上注入客户端运行时状态。
 *
 * ## 为什么注入"每条事件"而不是只发快照事件
 *
 * 单靠 `client_config_snapshot`（冷启动 + 每次变更各 1 条）只能回答"这个用户开了
 * 息屏运行吗"，无法回答"**这次失败发生时**他的机器是锁屏状态吗"。把低基数
 * 字段注入每一条事件，才能做"按配置分层"的交叉分析（例如"开启息屏运行的用户，
 * 长任务成功率是否更高""锁屏期间的请求失败率是否异常"）。
 *
 * ## 与调用方显式值的关系
 *
 * 与 `TimezoneEventProcessor` 一致：**不覆盖调用方显式传的值**。
 * 电源态写入 `clientHardware.powerState`；防休眠 / 沙盒 / 代理在 `clientSettings`，不另建列。
 */
export declare class ClientStateEventProcessor implements EventProcessor {
    protected readonly logger?: Logger;
    protected readonly provider?: ClientStateProvider;
    process({ event }: EventProcessContext): Promise<void>;
    private readState;
}
