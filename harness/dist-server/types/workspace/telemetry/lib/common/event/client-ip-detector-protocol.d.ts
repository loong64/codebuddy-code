/**
 * 客户端公网 IP 探测器（仅海外版）
 *
 * 用于在 `/v2/report` 事件公共字段中注入客户端出口 IP，由后台按国家维度
 * 分析海外版用户分布。详见
 * - 字段定义：`event-protocol.ts::ClientIpEventPayload`
 * - 注入处理器：`processors/client-ip-processor.ts::ClientIpEventProcessor`
 * - Node 端实现：`packages/telemetry/src/node/event/client-ip-detector.ts`
 *
 * 设计原则
 * - **同步读取**：`getSync()` 必须无 I/O 副作用，processor 可以在每条事件
 *   上同步调用。实际网络探测由实现类在 `ApplicationLifecycle.initialize()`
 *   阶段后台触发（fire-and-forget），不阻塞主流程。
 * - **失败静默**：探测超时/网络错误返回 undefined，事件正常上报但缺省
 *   `clientIp` 字段，不影响其它字段落表。
 * - **海外版 only**：实现类必须自行检查 `product.isOversea`，国内版始终
 *   返回 undefined。
 * - **可选注入**：浏览器目标无 Node 实现时，处理器以 `@Optional()` 注入，
 *   detector 缺失即跳过 IP 字段。
 */
export declare const ClientIpDetector: unique symbol;
export interface ClientIpDetector {
    /**
     * 同步读取已缓存的客户端公网 IP。
     *
     * - 海外版且探测成功：返回 IP 字符串
     * - 海外版但仍在探测中 / 探测失败 / 国内版：返回 undefined
     *
     * 实现必须保证零 I/O，可在 hot path 上调用。
     */
    getSync(): string | undefined;
}
