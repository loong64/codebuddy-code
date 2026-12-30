export declare const POWERSHELL_SAFE_DELETE_PRELUDE: string;
/**
 * 逆向 {@link wrapPowerShellCommandWithSafeDelete}：剥掉工具注入的 safe-delete 前导
 * （可选的 inline bulk-guard env、safe-delete 主脚本、assert 门禁、native replay 脚本），
 * 只留下用户脚本。
 *
 * 仅供审批展示等只读用途；执行必须始终使用原包装命令。只做精确前缀匹配：
 * inline env 只允许出现在整段包装最前面且其后必须紧跟完整前导块，因此用户脚本
 * 即使以同样的 `if ($env:CODEBUDDY_WINDOWS_NATIVE_DELETE -ne '1') { ... }` 开头也不会被误删。
 */
export declare function stripPowerShellSafeDeletePrelude(script: string): string;
export declare function wrapPowerShellCommandWithSafeDelete(command: string, options?: {
    enabled?: boolean;
    inlineEnv?: Record<string, string | undefined>;
}): string;
