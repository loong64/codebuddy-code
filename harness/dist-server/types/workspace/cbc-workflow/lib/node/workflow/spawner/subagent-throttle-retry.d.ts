/**
 * SubagentThrottleRetry —— 限流特征识别 + 一次 45s 退避重试。
 *
 * 单一职责:在一次 spawn 失败后,根据特征判断是否是被限流,
 * 是则睡 45s 再重跑一次;依旧失败就抛出去。
 *
 * 限流判定(对齐深度文档,五要素 AND):
 *   stopReason == null
 *   structured === undefined
 *   outputTokens < 50
 *   durationMs > stallMs * 0.5
 *   text.match(/(rate.?limit|throttl|429|too many requests)/i) || error.message 同上
 *
 * 不负责:执行 spawn 本身(由 caller 提供 attempt 工厂)。
 */
import { WorkflowSubagentResult } from '../workflow-protocol.js';
interface AttemptArgs {
    abortSignal: AbortSignal;
    stallMs: number;
}
export type SubagentAttempt = (args: AttemptArgs) => Promise<WorkflowSubagentResult>;
export declare class SubagentThrottleRetry {
    private readonly stallMs;
    private readonly sleep;
    constructor(stallMs?: number, sleep?: (ms: number, signal: AbortSignal) => Promise<void>);
    run(attempt: SubagentAttempt, abortSignal: AbortSignal): Promise<WorkflowSubagentResult>;
    private tryOnce;
    /**
     * 五要素 AND 判定。result 缺失就用 error 判定文本特征。
     */
    private looksThrottled;
}
export {};
