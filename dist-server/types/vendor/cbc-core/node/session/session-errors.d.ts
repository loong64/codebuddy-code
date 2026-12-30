import { CustomError } from '@celljs/core';
/**
 * Custom error types for session management
 */
/**
 * Session 不存在错误
 * 尝试 resume/fork 一个不存在的 session 时抛出
 */
export declare class SessionNotFoundError extends CustomError {
    readonly sessionId: string;
    constructor(sessionId: string);
}
/**
 * Session ID 格式无效错误
 */
export declare class InvalidSessionIdError extends CustomError {
    readonly sessionId: string;
    constructor(sessionId: string);
}
/**
 * --resume-session-at 目标消息不存在错误
 *
 * 文案固定为 `No message found with message.uuid of: <id>`——SDK/CloudAgent 侧可据此做错误分类。
 */
export declare class SessionResumeAtNotFoundError extends CustomError {
    readonly messageId: string;
    constructor(messageId: string);
}
/**
 * 读取会话历史期间文件被截短 / 清零（并发改写）。
 * 与「会话不存在」不同：不能退化为 undefined，否则上层会按同一 id 新建空会话、
 * 把残缺历史当成完整历史继续追加。
 */
export declare class SessionTranscriptChangedError extends CustomError {
    constructor(message: string);
}
/**
 * 按 name 识别，不只依赖 instanceof：重复打包 / 多份类实例下 instanceof 会失效，
 * 失效即退化回「吞成 undefined → 按同 id 新建空会话」（与 isSessionPersistenceError 同款约定）。
 */
export declare function isSessionTranscriptChangedError(error: unknown): error is SessionTranscriptChangedError;
export type SessionHistoryBudgetDimension = 'bytes' | 'items';
/**
 * 执行态冷恢复（`loadMode: 'execution'`）配置了显式 `executionBudget` 且活跃段超限时抛出（#226240 / #238405）。
 * 必须 fail-closed 上抛，禁止吞成 undefined 导致调用方按同 id 新建空会话覆盖原文件。
 */
export declare class SessionHistoryBudgetExceededError extends CustomError {
    readonly dimension: SessionHistoryBudgetDimension;
    readonly limit: number;
    readonly observed: number;
    readonly filePath?: string | undefined;
    constructor(dimension: SessionHistoryBudgetDimension, limit: number, observed: number, filePath?: string | undefined);
}
/** 按 name 识别，避免多份打包实例导致 instanceof 失效并退化为新建空会话。 */
export declare function isSessionHistoryBudgetExceededError(error: unknown): error is SessionHistoryBudgetExceededError;
/**
 * Fork 操作失败错误
 * 找不到源 session 时抛出
 */
export declare class ForkOperationError extends CustomError {
    constructor(message?: string);
}
/**
 * Session 被中止错误
 * 通用的 session abort 错误
 */
export declare class SessionAbortedError extends CustomError {
    constructor(message?: string);
}
/**
 * 上下文压缩导致的 Session 中止错误
 * 当 compactAndSummarize 触发 abort 时抛出
 */
export declare class SessionCompactionAbortError extends CustomError {
    constructor();
}
/**
 * 用户主动中断错误
 * message 与 INTERRUPTED_BY_USER_MESSAGE 常量保持一致
 */
export declare class InterruptedByUserError extends CustomError {
    constructor();
}
/** 宿主显式停止；保留 AbortError 语义，并通过原 run 的 signal 区分内部中止。 */
export declare class UserInterruptAbortError extends DOMException {
    constructor();
}
/**
 * SDK 权限拒绝错误
 * SDK 模式下权限请求被拒绝时抛出
 * 注意：与 tool-protocol.ts 中的 PermissionDeniedError 不同，这是 SDK 层面的权限拒绝
 */
export declare class SdkPermissionDeniedError extends CustomError {
    readonly interrupt: boolean;
    constructor(reason?: string, interrupt?: boolean);
}
/**
 * 交互已被另一条通道抢答。
 *
 * 双通道场景专用：同一个 AskUserQuestion 同时推给了 A2A 和 stream-json，
 * 先答的一方生效，输的一方收到这个错误退场。
 *
 * **不能用 `SdkPermissionDeniedError(reason, true)` 代替**——那个 interrupt
 * 语义是「取消整轮」，会 abort 掉整个 session，而这里只是这条 bid 不再需要
 * 了，轮次必须照常跑下去。
 *
 * 经 `AbortController.abort(reason)` 传递：等待方从 `signal.reason` 取回它，
 * 于是不需要在包之间新增接口——cbc-a2a 依赖 cbc-core，反向不成立。
 */
export declare class InteractionSupersededError extends CustomError {
    readonly toolCallId: string;
    /** 谁抢答的，进日志用（如 `'stream-json'` / `'a2a'`）。 */
    readonly resolvedBy: string;
    constructor(toolCallId: string, 
    /** 谁抢答的，进日志用（如 `'stream-json'` / `'a2a'`）。 */
    resolvedBy: string);
}
/** `AbortSignal.reason` 是 unknown，判型收在一处，避免各处重复 instanceof。 */
export declare function supersededReasonOf(signal: AbortSignal): InteractionSupersededError | undefined;
/**
 * Agent 等待超时错误
 * 等待 agent_end 状态超时时抛出
 */
export declare class AgentTimeoutError extends CustomError {
    constructor(message?: string);
}
//# sourceMappingURL=session-errors.d.ts.map