import { type Session } from '../../vendor/cbc-core/node/index.js';
/**
 * 记录一次工具调用真正开始执行的单调时钟起点（排除审批等待、前置钩子与策略检查）。
 * 按 `(session, callId)` 隔离并发调用与 subagent 会话；重复调用会覆盖同一 callId 的前一次尝试。
 */
export declare function markToolExecutionStart(session: Session | undefined, callId: string | undefined, startedAt?: number): void;
/**
 * 在工具体返回/抛错/取消时立即锁定实际执行耗时（毫秒，非负 Int32），
 * 避免混入后续 PostToolUse、落盘与 history 排队耗时。
 */
export declare function finishToolExecution(session: Session | undefined, callId: string | undefined, endedAt?: number): number | undefined;
/**
 * 非破坏性读取工具实际执行耗时（毫秒，非负 Int32）：
 * - 未进入过实际执行（如审批拒绝、策略拦截、参数校验失败、前置拒绝跳过）返回 `undefined`；
 * - 已完成结算的返回锁定的 `durationMs`，供 `chat_tool_action`、`chat_web_search_action` 与重试路径共享；
 * - 若执行中取消且结果先于 `finally` 进入恢复上报，按当前单调时钟兜底计算。
 */
export declare function readToolExecutionDuration(session: Session | undefined, callId: string | undefined, now?: number): number | undefined;
