/**
 * 按首个 PowerShell 命令判断是否允许超时转后台，忽略大小写。
 * 以 cd、Set-Location 或 sl 开头时，检查切换目录后的命令。
 */
export declare function isAutoBackgroundAllowed(command: string): boolean;
