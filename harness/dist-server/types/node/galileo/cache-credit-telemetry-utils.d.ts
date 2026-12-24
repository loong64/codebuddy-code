/**
 * Cache & Credit Observability Helpers (CBC)
 *
 * 集中维护低基数分桶函数、会话级一次性标记（after_cold_resume / after_compact /
 * after_model_switch）、模型调用与轮次级 cache/credit 聚合，以及多媒体工具（ImageGen /
 * VideoGen / ViewImage）计费维度提取。
 *
 * 设计约束：
 * - 会话运行时状态存放于 WeakMap，不污染 `session.meta`，不落盘，随 Session GC 自动回收。
 * - 所有函数 fail-open：任何输入异常均返回安全缺省值，绝不中断对话或持久化主链路。
 */
import type { SessionLike } from './galileo-session-bridge-protocol';
export type ItemCountBucket = '<100' | '100~499' | '500~999' | '1000~1999' | '2000~2999' | '3000~4999' | '>=5000';
export type FileSizeBucket = '<1MB' | '1~10MB' | '10~50MB' | '>50MB';
export type CompactDurationBucket = '<2s' | '2~10s' | '10~30s' | '30~120s' | '>120s';
export declare function bucketItemCount(count: number): ItemCountBucket;
export declare function bucketFileSize(bytes: number): FileSizeBucket;
export declare function bucketCompactDurationMs(durationMs: number): CompactDurationBucket;
export interface RequestLifecycleMarkers {
    afterColdResume: boolean;
    afterCompact: boolean;
    afterModelSwitch: boolean;
}
export interface ConsumedRequestMarkers extends RequestLifecycleMarkers {
    switchedFromModel?: string;
    switchedToModel?: string;
}
export interface BillingUsageFields {
    inputTokens?: number;
    outputTokens?: number;
    cacheReadTokens?: number;
    cacheWriteTokens?: number;
    /** 缓存命中率百分比（0–100，保留两位小数；辅助单条排查与检索，全局聚合请用 SUM(cache_read)/SUM(input)） */
    cacheHitRatePct?: number;
    credit?: number;
}
export interface RequestBillingStats extends BillingUsageFields {
    modelCallCount: number;
}
export interface TurnTaskBillingStats {
    creditTotal?: number;
    inputTokensTotal?: number;
    cacheReadTotal?: number;
    cacheWriteTotal?: number;
    /** 本轮加权缓存命中率百分比（0–100，保留两位小数） */
    cacheHitRatePct?: number;
    modelCallCount: number;
}
/** 标记会话刚经历磁盘冷恢复，下一条主模型请求将携带 `after_cold_resume=true`（消费后清零）。 */
export declare function markSessionColdResumed(session: object): void;
/** 标记会话刚完成一次上下文压缩，下一条主模型请求将携带 `after_compact=true`（消费后清零）。 */
export declare function markSessionCompacted(session: object): void;
/**
 * 在发起一次主模型请求前消费会话一次性标记，并检测同会话内模型切换。
 *
 * - 返回值用于当前单次 HTTP 调用的 `model_request` / `model_stream` span（一次性生效）。
 * - 同时 OR 归并进当前 `conversationRequestId` 对应的 turn 缓存，供轮末
 *   `agent.request.success_detail` / `error_detail` 读取。
 */
export declare function consumeSessionRequestMarkers(session: object, effectiveModel: string | undefined, conversationRequestId?: string): ConsumedRequestMarkers;
/** 读取当前轮次已记录的 `after_*` 标记（不消费、不修改状态）。 */
export declare function getActiveRequestMarkers(session: object, conversationRequestId?: string): RequestLifecycleMarkers;
/**
 * 计算缓存命中率百分比（0–100，保留两位小数）。
 *
 * - OpenAI / 网关协议中 `inputTokens`（`prompt_tokens`）已包含 `cacheReadTokens`，直接作分母；
 * - Anthropic 原生协议中 `input_tokens` 仅含未命中部分（可能出现 `cacheReadTokens > inputTokens`），
 *   此时分母回退为 `inputTokens + cacheReadTokens + (cacheWriteTokens ?? 0)`，确保结果严格落在 [0, 100]。
 * - 分母 <= 0 或缺少有效字段时返回 undefined。
 */
export declare function computeCacheHitRatePct(inputTokens: number | undefined, cacheReadTokens: number | undefined, cacheWriteTokens?: number): number | undefined;
/** 从供应商原始 usage 对象归一化提取 token / cache / credit 字段。 */
export declare function extractBillingUsageFromRawUsage(rawUsage: unknown): BillingUsageFields;
/**
 * 记录流式 / 非流式响应中观察到的单次模型调用 usage（按 callKey 幂等合并）。
 * 用于覆盖 `trace-stop-hook` 早于 history 落盘或流中途报错携带部分 usage 的场景。
 */
export declare function recordSessionRequestBillingSnapshot(session: object, conversationRequestId: string | undefined, callKey: string, rawUsage: unknown): void;
/**
 * 汇总当前轮次（conversationRequestId）的 token / cache / credit 统计，
 * 供 `agent.request.success_detail` / `error_detail` 使用。
 * 优先读 `session.history`（含子代理/生成工具结算后的完整口径），缺失时回落到
 * SSE/非流式实时捕获的 WeakMap 缓存。
 */
export declare function extractModelRequestBillingStats(session: object & {
    history?: readonly unknown[];
    conversationRequestId?: string;
}, conversationRequestId?: string): RequestBillingStats;
/**
 * 汇总整轮 task（conversationRequestId）的 `credit_total` / `input_tokens_total` /
 * `cache_read_total` / `cache_write_total` / `cache_hit_rate_pct` / `model_call_count`，
 * 供 `agent.task.outcome_detail` 使用。
 */
export declare function collectTurnTaskBillingStats(session: object & {
    history?: readonly unknown[];
    conversationRequestId?: string;
}, conversationRequestId?: string): TurnTaskBillingStats;
export type MediaToolKind = 'image_gen' | 'video_gen' | 'view_image';
export type ViewImageInputMode = 'relay' | 'direct' | 'omit';
export interface MediaToolTelemetry {
    mediaKind: MediaToolKind;
    credit?: number;
    mediaModel?: string;
    imageInputMode?: ViewImageInputMode;
}
export declare function extractMediaToolTelemetry(toolName: string, toolResponse: unknown): MediaToolTelemetry | undefined;
export declare function recordGalileoTraceEvent(session: SessionLike | undefined, eventName: string, attributes: Record<string, string | number | boolean>, options?: {
    errorMessage?: string;
}): void;
