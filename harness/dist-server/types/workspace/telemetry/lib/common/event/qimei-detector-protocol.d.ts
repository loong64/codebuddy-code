/**
 * QIMEI36 探测器。
 *
 * QIMEI36 是设备级通用身份 ID。具体 native SDK 调用由接入端完成，telemetry
 * processor 优先同步读取缓存；首批事件缓存未就绪时可等待一次探测结果。
 */
export declare const QimeiDetector: unique symbol;
export interface QimeiDetector {
    /**
     * 同步读取已缓存的 QIMEI36。
     *
     * - 探测成功：返回 QIMEI36 字符串
     * - 未就绪 / 探测失败 / 未配置 / 当前端未接入：返回 undefined
     *
     * 实现必须保证零 I/O，可在埋点 hot path 上调用。
     */
    getSync(): string | undefined;
    /**
     * 等待探测完成并返回 QIMEI36。
     *
     * 实现应复用同一个 in-flight 探测 Promise，避免并发事件重复触发 native SDK。
     */
    getAsync?(): Promise<string | undefined>;
}
