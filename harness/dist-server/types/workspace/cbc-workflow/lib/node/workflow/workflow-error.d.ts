/**
 * Workflow 错误类型层级。
 *
 * 设计:
 * - 一个抽象基类 WorkflowError + 多个语义子类。
 * - 每个子类都有 errorCode 数字(便于日志聚合),与深度文档 §"errorCode 表"对齐。
 * - 子类构造函数语义化,而不是暴露 message 字符串拼接给调用方。
 *
 * 错误码表(对齐深度分析文档):
 *   1 - source 解析失败(找不到 / 太大 / 路径越界)
 *   2 - 解析失败(语法错误 / meta 非字面量)
 *   3 - 编译失败(vm.Script 编译错误 / resume 入参非法)
 *   4 - 确定性破坏(Date.now / Math.random / new Date)
 *   5 - 运行期 abort(用户取消)
 *   6 - agent 上限(MAX_AGENTS_PER_RUN)
 *   7 - 预算超限(WorkflowBudgetExceeded)
 *   8 - sandbox 异常(脚本执行抛错)
 *   9 - parallel 全军覆没(所有子任务失败)
 */
export declare abstract class WorkflowError extends Error {
    abstract readonly errorCode: number;
    constructor(message: string, options?: {
        cause?: unknown;
    });
}
export declare class WorkflowSourceError extends WorkflowError {
    readonly reason: 'not_found' | 'too_large' | 'path_unsafe' | 'ambiguous_input' | 'empty';
    readonly errorCode = 1;
    constructor(reason: 'not_found' | 'too_large' | 'path_unsafe' | 'ambiguous_input' | 'empty', message: string);
}
export declare class WorkflowParseError extends WorkflowError {
    readonly loc?: {
        line: number;
        column: number;
        offset: number;
    } | undefined;
    readonly errorCode = 2;
    constructor(message: string, loc?: {
        line: number;
        column: number;
        offset: number;
    } | undefined);
}
export declare class WorkflowCompileError extends WorkflowError {
    readonly errorCode = 3;
    constructor(message: string, options?: {
        cause?: unknown;
    });
}
export declare class WorkflowDeterminismError extends WorkflowError {
    readonly violations: ReadonlyArray<{
        pattern: string;
        line: number;
        column: number;
    }>;
    readonly errorCode = 4;
    constructor(violations: ReadonlyArray<{
        pattern: string;
        line: number;
        column: number;
    }>);
}
export declare class WorkflowAbortedError extends WorkflowError {
    readonly reason: string;
    readonly errorCode = 5;
    constructor(reason: string);
}
export declare class WorkflowAgentCapError extends WorkflowError {
    readonly cap: number;
    readonly errorCode = 6;
    constructor(cap: number);
}
export declare class WorkflowBudgetExceededError extends WorkflowError {
    readonly total: number;
    readonly spent: number;
    readonly remainingNeeded: number;
    readonly errorCode = 7;
    constructor(total: number, spent: number, remainingNeeded: number);
}
export declare class WorkflowSandboxError extends WorkflowError {
    readonly errorCode = 8;
    constructor(message: string, options?: {
        cause?: unknown;
    });
}
/**
 * parallel(items) 的所有子任务都失败时抛出。
 *
 * 默认行为:任何一批 parallel 都"全军覆没"时,workflow 应当停止下游无意义的工作并失败,
 * 让 CompletionDispatcher 走失败 reminder 路径,避免 sandbox 看似成功 return 但实际无产出。
 *
 * Opt-out:`parallel(items, { allowAllFailures: true })` —— 业务确认"成功几个就行,
 * 全失败也按空数组处理"时使用,仍返回 [null, null, ...]。
 */
export declare class WorkflowParallelExhaustedError extends WorkflowError {
    readonly total: number;
    readonly errors: ReadonlyArray<string>;
    readonly errorCode = 9;
    constructor(total: number, errors: ReadonlyArray<string>);
}
