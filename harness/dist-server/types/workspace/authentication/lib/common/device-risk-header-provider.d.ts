/**
 * 设备指纹请求头数据源。
 *
 * 与 {@link AuthStateHeaderProvider} 的分工：
 * - `AuthStateHeaderProvider`：`auth/state` 的**业务头**（qimei36、应用宝 clickId、
 *   渠道号、设备 id 列表），允许异步（实现里可能要等 resolver）。
 * - `DeviceRiskHeaderProvider`（本文件）：**只有**设备指纹两件套，必须同步返回、
 *   不得触发任何原生采集。它会被 token 轮询（1s 一次）与 chat 请求路径反复调用。
 *
 * 由宿主可选绑定到 CellJS 容器；未绑定（插件 / 未接入的产品 / 单测）时按
 * `@Optional()` 注入为 undefined，调用方拿到空对象，请求头与接入前完全一致。
 *
 * 语义约定：
 * 1. `snapshot()` 只读进程内缓存，O(1)，不 await、不写盘、不跨进程；
 * 2. `X-Device-Token` 与 `X-Device-Token-Error` **互斥**，都为空时不带（不发空串）；
 * 3. 具体取值与归一（例如把 SDK 错误对象映射成错误码）由实现方负责，本包不透传
 *    任何厂商概念，也不替业务决定错误码取值域。
 */
export declare const DeviceRiskHeaderProvider: unique symbol;
/** 设备指纹成功头。与 services/pkg/client/http/header.go 保持一致，禁止改名。 */
export declare const DEVICE_TOKEN_HEADER = "X-Device-Token";
/** 设备指纹失败头。同上。 */
export declare const DEVICE_TOKEN_ERROR_HEADER = "X-Device-Token-Error";
/**
 * 请求路径上等待设备指纹的上限（模型请求与认证 token 签发/刷新共用）。
 *
 * 取值依据：Windows 真机首采实测 **3283ms**（macOS < 150ms）。1s / 3s 两版都会在首采
 * 落定前超时，导致首个请求漏传指纹；5s 留约 1.7s 余量。
 *
 * 只作用于「首采未落定」的那一次：落定后走同步快照命中，零等待；采集不可用
 * （平台不支持 / 未配置 / 加载失败）时立即返回，同样不等待。
 *
 * 三接口（chat / auth/token / auth/token/refresh）由需求要求必传，改这个值前先确认
 * Windows 首采耗时仍在上限之内。
 */
export declare const DEVICE_RISK_LOOKUP_TIMEOUT_MS = 5000;
/** 采集层快照的最小契约；宿主可扩展额外字段（采集时刻、来源等）。 */
export interface DeviceRiskSnapshot {
    /** 采集成功值。为空表示本次没有可用指纹。 */
    token?: string;
    /** 采集失败码。仅在 token 为空时有意义。 */
    error?: string;
}
export interface DeviceRiskHeaderProvider {
    /**
     * 返回本次请求要携带的设备指纹头（至多一个），或空对象。
     *
     * 必须同步、无 IO：调用方可能在登录轮询循环里每秒调用一次。
     */
    snapshot(): Record<string, string>;
    /**
     * 有界等待版本。
     *
     * 首次采集是异步的：进程启动后的第一个请求若只读缓存必然为空。模型请求可以
     * 承担一次性等待（与 Desktop 的 1s 快照等待对齐），因此允许实现方在这里
     * 最多等待 `timeoutMs`，拿不到仍返回空对象——**绝不无限等待**。
     *
     * 未实现时调用方退回 {@link snapshot}（等价于不等待）。
     */
    snapshotWithin?(timeoutMs: number): Promise<Record<string, string>>;
}
/**
 * 把快照组装成请求头：token 优先，其次 error，都没有则空对象。
 *
 * 这是三端唯一的组装规则实现点——不要在调用方再写一遍互斥判断。
 */
export declare function buildDeviceRiskHeaders(risk: DeviceRiskSnapshot): Record<string, string>;
