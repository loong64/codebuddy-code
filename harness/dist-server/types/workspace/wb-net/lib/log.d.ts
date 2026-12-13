/**
 * wb-net 通用日志出口——模块级单例（进程环境，非构造注入）。
 *
 * 设计：
 * - **行为注入、观察环境化**：影响状态迁移/含副作用的依赖（now / params /
 *   persist）保持构造注入（确定性回放的结构保证）；日志只观察
 *   不影响行为，走模块级单例——零管线成本：新埋点直接 import `wbNetLog`，
 *   无需逐层加构造参数（TokenHttpDns 等此前无法接线的组件由此解锁日志）。
 * - **设置路径**：宿主 `initWbNet({ log })`（一次性装配，推荐）；或直接
 *   `setWbNetLog`（高级逃生口，last-wins）。未设置 = no-op 静默。
 * - **调用时读取**：埋点取当前值——晚于组件构造的设置同样生效。
 * - **wb-net 产日志，宿主管落地**：级别过滤与落盘目标由宿主 logger 决定；
 *   wb-net 不自建日志设施（与 onObservation/onTelemetry 端口同源纪律）。
 * - **消息约定**：`[wb-net] [组件] 内容`；info = 状态迁移与关键事件
 *   （事件级，每请求级决策细节不打日志）、warn = 能力缺失或环境异常。
 *   无 error 级：错误经 WbNetError 抛给调用方，不走日志双写。
 * - **敏感信息**：消息不携带凭据（proxyAuth 密码 / token 等）；URL 一律
 *   只取 hostname。
 * - **测试隔离**：`setWbNetLog` 注入捕获数组；`resetWbNetLogForTests`
 *   复位（resetDefaultWbNetScopeForTests 联动调用）。
 *
 * 本文件零 import（与 errors.ts 同级的中立层）：policy/ 可安全 import
 * （硬纪律 1 只禁 `@genie/*` 与 `src/executor/*`）。
 */
/** 日志级别（宿主 logger 语义对齐；debug 已收窄——高频决策细节不打日志）。 */
export type WbNetLogLevel = 'info' | 'warn';
/** 通用日志出口（装配层注入宿主 logger 的适配器）。 */
export type WbNetLogFn = (level: WbNetLogLevel, msg: string) => void;
/** 设置进程级日志出口（initWbNet 的 log 参数经此落地；直接调用为高级逃生口，last-wins）。 */
export declare function setWbNetLog(log: WbNetLogFn): void;
/** 埋点入口（wb-net 内部模块直接消费；调用时读取当前值——晚设置同样生效）。 */
export declare function wbNetLog(level: WbNetLogLevel, msg: string): void;
/** 测试隔离：复位为 no-op（resetDefaultWbNetScopeForTests 联动调用）。 */
export declare function resetWbNetLogForTests(): void;
