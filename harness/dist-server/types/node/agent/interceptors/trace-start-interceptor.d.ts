/**
 * 非用户发起的 run 的 interaction trace 兜底。
 *
 * USER_PROMPT_SUBMIT（TraceStartHook）只在「真实用户输入」批次上触发：
 * SessionManager.addHistory 用 `isRealUserMessageItem` 过滤，system teammate /
 * teammate-message / task-notification 这类框架注入的 user item 全部被排除，
 * 于是后台任务完成唤醒的那一轮既没有 interaction root span，也没有 session.traceId：
 * 模型请求 trace_id 为空，trace 文件里也查不到这轮的 conversationRequestId。
 *
 * 这些 run 照样走 AgentRunInterceptor 链，因此在链上按「没有外部用户 prompt」兜底
 * 建一次 trace。用户轮的 trace 已由 hook 建好，这里会按 session.traceId /
 * conversationRequestRootSpan 早退，不会重复。
 *
 * 兜底不等于丢弃入站身份：retry / 续跑这类 run 没有用户消息文本（hook 不触发），
 * 但请求边界仍可能带了 W3C carrier（`_meta.traceparent`）。此时必须沿用调用方的
 * trace，否则同一 conversationRequestId 的续跑会落到另一条链路上。
 */
import { AgentRunInterceptor, AgentRunInterceptorPriority, type AgentRunRequest } from '../../../vendor/cbc-core/node/index.js';
import { Logger, TraceService } from '../../../workspace/telemetry/lib/common/index.js';
export declare class TraceStartAgentRunInterceptor implements AgentRunInterceptor {
    priority: AgentRunInterceptorPriority;
    protected readonly logger: Logger;
    protected readonly traceService: TraceService;
    intercept(request: AgentRunRequest): Promise<void>;
}
