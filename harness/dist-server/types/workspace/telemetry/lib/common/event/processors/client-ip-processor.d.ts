import { ClientIpDetector } from '../client-ip-detector-protocol.js';
import { EventProcessContext, EventProcessor } from '../event-protocol.js';
/**
 * 在每条上报事件上同步注入客户端公网 IP。
 *
 * - `getSync()` 是零 I/O 同步读取，可在每次 send 前安全调用，不阻塞批量上报
 *   流程
 * - 仅海外版会注册 detector 实现并返回非空 IP；国内版及未就绪时字段缺省，
 *   不影响其它字段落表
 * - `@Optional()` 注入：浏览器目标无 Node 实现注册时，processor 表现为
 *   no-op，不会引发缺失依赖错误
 *
 * 与 `UserinfoEventProcessor` 一致采用"事件未显式提供时才填充"语义，避免
 * 覆盖业务侧手工设置的值（虽然 IP 字段一般不由业务侧显式注入）。
 */
export declare class ClientIpEventProcessor implements EventProcessor {
    protected readonly detector?: ClientIpDetector;
    process({ event }: EventProcessContext): Promise<void>;
}
/**
 * 模型上报通道（`ModelEventService`）也复用同一探测器。
 *
 * 与 `OSModelEventProcessor` 不同，模型事件结构上没有 `env.clientIp` 子字段
 * 容器；客户端 IP 仍写在事件根上的 `clientIp` 字段（与标准上报对齐），后台
 * 按统一字段落表。
 */
export declare class ClientIpModelEventProcessor implements EventProcessor {
    protected readonly detector?: ClientIpDetector;
    process({ event }: EventProcessContext): Promise<void>;
}
