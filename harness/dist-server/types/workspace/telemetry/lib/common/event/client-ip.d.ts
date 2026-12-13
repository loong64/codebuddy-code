/**
 * 用户公网 IP 的校验与"随事件携带"协议（common 层，零 Node 依赖）。
 *
 * 云端 Agent 在沙箱里发 `/v2/report` 时，网关看到的来源是沙箱出口。用户真实 IP 由上游随每轮
 * 请求带入（`telemetryClientInfo.clientIp`），再按**事件**写进 `X-Forwarded-For` 请求头：
 *
 * - 不能用进程级变量：库运行时（lamp-agent-pool）一个进程并发服务多个会话，会互相覆盖；
 * - 不能在发送时由 provider 推断：上报是批量异步的，发送时已没有会话上下文。
 *
 * 因此上报点（`attachTelemetryClientCarrier`）把校验后的 IP 放进事件的
 * {@link EVENT_FORWARDED_FOR_CARRIER} 字段，`StandardEventService` 在 processor 之后取出并删除，
 * 作为该事件所在批次的请求头。相同 IP 的事件合批，与其他批次分开发送。
 *
 * 该值仅用于统计，不能用于鉴权。
 */
/** 事件 payload 上的临时载体字段名；由 `StandardEventService` 取出后删除，不会进入上报 body。 */
export declare const EVENT_FORWARDED_FOR_CARRIER = "__forwardedFor";
export declare const FORWARDED_FOR_HEADER = "X-Forwarded-For";
/**
 * 校验并规范化 IP 字面量；非法返回 undefined。
 *
 * 目的是挡住写进请求头 / 事件字段的任意字符串（域名、多值、含换行的注入串），
 * 只放行 IPv4 与 IPv6 字面量。口径对齐 Go `net.ParseIP`：IPv4 段不允许前导零，不接受 zone（`%eth0`）。
 */
export declare function normalizeClientIp(raw: unknown): string | undefined;
