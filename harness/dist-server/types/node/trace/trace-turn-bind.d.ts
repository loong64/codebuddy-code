/**
 * 把 interaction root span 绑定到 session：traceId 兜底、turn OTel 载体、
 * span 属性与模型请求头。
 *
 * 两个入口共用同一份绑定逻辑：
 * - `TraceStartHook`：用户提交 prompt（USER_PROMPT_SUBMIT）开启的一轮；
 * - `TraceStartAgentRunInterceptor`：后台任务通知等**非用户发起**的 run
 *   （teammate-message / task-notification）开启的一轮。
 *
 * 后者原先完全没有 trace 上下文：session.traceId 为空、模型请求 trace_id 为空、
 * 没有 interaction span，导致这一轮的 requestId 在任何 trace 文件里都查不到。
 */
import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type RootSpan } from '../../workspace/telemetry/lib/common/index.js';
export interface BindInteractionTraceOptions {
    /** 用户 / 内部输入的原文，仅用于 span 属性里的长度与（可选）内容。 */
    prompt?: string;
    /** 是否把 prompt 原文写进 span（OTEL_LOG_USER_PROMPTS 门控）。 */
    logUserPrompts?: boolean;
    /** 本机是否允许写入共享 span；为 false 时原文只进企业 primary 副本。缺省同 logUserPrompts。 */
    localLogUserPrompts?: boolean;
}
export interface BindInteractionTraceResult {
    /** 实际写入 session 与请求头的 traceId（全零兜底后一定是有效值）。 */
    effectiveTraceId: string;
    /** root span 返回的是全零 traceId，本次用随机值兜底。 */
    generatedTraceId: boolean;
}
/**
 * 绑定 interaction span。调用方负责创建 span；（用户轮）tracing 重初始化闸门也由调用方开启。
 */
export declare function bindInteractionTrace(session: Session, rootSpan: RootSpan, options?: BindInteractionTraceOptions): BindInteractionTraceResult;
