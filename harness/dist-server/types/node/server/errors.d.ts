/**
 * /server 出口的具名错误类（claude agent sdk 惯例：AbortError 同款「导出特定
 * Error」形）。零依赖纪律：本文件进 lite 产物（facade 直供、无需装载 bundle），
 * bundle 内联同源副本——跨副本 instanceof 不可靠，宿主判别一律走 isXxxError
 * guard（name 判别兜双副本）。
 */
/**
 * QueryOptions.tools / mcpServers 装配错误：tools[] 混合形里的 tool() 定义
 * 重名、与内置名冲突、无法识别的数组项、custom_tools 保留名冲突等。
 */
export declare class ToolsOptionError extends Error {
    readonly name: string;
}
export declare class SessionHistoryReadError extends Error {
    readonly name = "SessionHistoryReadError";
}
/**
 * 激活阶段（`run_started` 已发出后）读取会话历史失败的具名错误。
 * 与 run 前准入的 `SessionHistoryReadError`（零 run 帧、走 `-32603` 预检拒绝）区分，
 * 避免 Harness `rejectedAdmission` 抢跑并泄露孤儿 `running`/`error`/`idle` 帧；
 * 统一由 `queryFailureResult()` 产出规范 `terminal`，经 `run_completed` 单口收口。
 */
export declare class SessionActivationHistoryError extends Error {
    readonly name = "SessionActivationHistoryError";
}
export declare function isSessionActivationHistoryError(error: unknown): error is SessionActivationHistoryError;
/**
 * 请求准入阶段（run 之前）因内部原因失败的具名错误。与 SessionHistoryReadError 分开：
 * 前者对应「会话历史读不了」，后者是存储解析等内部失败；Harness 按 name 判定为 run 前拒绝，
 * 不能用裸 Error 冒泡（那样会等一个永远不会来的 ACK）。
 */
export declare class SessionAdmissionError extends Error {
    readonly name = "SessionAdmissionError";
}
export declare function isToolsOptionError(error: unknown): error is ToolsOptionError;
/**
 * QueryOptions.agent 错误：指定的主 agent 在本进程 agent 目录里不存在。
 * 刻意 fail-loud（边界规则）：静默回落默认 agent 就是「expert 语义被无声丢弃」
 * ——lamp skills 事故同类失败形。会话档插件 agent 的装载缺口见 issue #108461。
 */
export declare class AgentOptionError extends Error {
    readonly name: string;
}
export declare function isAgentOptionError(error: unknown): error is AgentOptionError;
/** Rewind failed before the durable branch commit. */
export declare class SessionRewindError extends Error {
    readonly code: 'busy' | 'not_found' | 'invalid_target' | 'unsupported_store';
    readonly name = "SessionRewindError";
    constructor(code: 'busy' | 'not_found' | 'invalid_target' | 'unsupported_store', message: string);
}
export declare function isSessionRewindError(error: unknown): error is SessionRewindError;
