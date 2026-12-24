/**
 * 本地沙箱准备失败（#227770）：在 fail-closed 策略或 Windows 会话级文件虚拟化（VFS）
 * 强制隔离要求下，沙箱不可用时必须阻断本轮执行，但不能洗白成无归因的 `internal_error`。
 *
 * `category` 走 `ResultMessageUtils.extractStructuredErrorInfo` 顶层字段通道，
 * 由 `acp-error-model.ts` 映射成公共规范错误码 `sandbox_prepare_failed`，
 * 且对外 `additionalDetails` 只保留封闭枚举 `phase` / `reason`，不暴露本机路径或管道名。
 */
export declare const SANDBOX_PREPARE_FAILED_CATEGORY: "sandbox_prepare_failed";
export type SandboxPrepareFailurePhase = 'vfs_mount' | 'startup' | 'policy_check';
export type SandboxPrepareFailureReason = 'sandbox_required' | 'startup_failed' | 'executable_missing' | 'platform_unsupported';
export interface SandboxPrepareFailedErrorOptions {
    readonly phase: SandboxPrepareFailurePhase;
    readonly reason: SandboxPrepareFailureReason;
    readonly cause?: unknown;
}
export declare class SandboxPrepareFailedError extends Error {
    /** Read by the ACP error model; keep the spelling stable, it is a wire-visible classification. */
    readonly category: "sandbox_prepare_failed";
    readonly phase: SandboxPrepareFailurePhase;
    readonly reason: SandboxPrepareFailureReason;
    constructor(message: string, options: SandboxPrepareFailedErrorOptions);
}
