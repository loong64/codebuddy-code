import { Logger } from '../../logger/index.js';
import { EventProcessContext, EventProcessor } from '../event-protocol.js';
/**
 * 客户端运行时状态的只读快照来源。
 *
 * 由宿主（Desktop composition root）注入：内部**只持有内存快照，不做任何 I/O、
 * 不加锁**，因为本 processor 位于 `/v2/report` 批量上报与 Aegis 全埋点公共字段链路上，
 * 任何阻塞都会拖慢上报路径。
 *
 * 取不到时返回 `undefined`，processor 直接跳过（不写占位值）。
 */
export interface ClientStateSnapshot {
    /** 本次进程是否由操作系统开机自启拉起 */
    readonly openedAtLogin?: boolean;
    /** 本次开机自启来源（仅 openedAtLogin === true 时有效） */
    readonly autoLaunchSource?: 'default' | 'manual' | 'unknown';
}
export interface ClientStateProvider {
    /** 同步读取内存快照。实现方必须保证 O(1) 且无 I/O。 */
    getClientState(): ClientStateSnapshot | undefined;
}
/** 注入令牌（宿主侧绑定实现）。 */
export declare const CLIENT_STATE_PROVIDER: unique symbol;
/**
 * 在标准 `/v2/report` 事件及 `enrichEventPayload` / `collectCommonFields` 产出的公共字段上
 * 注入开机自启维度（`clientOpenedAtLogin` / `clientAutoLaunchSource`）。
 *
 * 与 `TimezoneEventProcessor` 一致采用 `??=` 语义：不覆盖调用方显式传的值。
 */
export declare class ClientStateEventProcessor implements EventProcessor {
    protected readonly logger?: Logger;
    protected readonly provider?: ClientStateProvider;
    process({ event }: EventProcessContext): Promise<void>;
    private readState;
}
