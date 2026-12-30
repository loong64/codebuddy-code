/**
 * 解析 `<pwsh|powershell> [-NoProfile ...] -Command "<script>"`，
 * 返回反转义（PowerShell 双引号 `` `" `` → `"`）后的脚本体；不是该形态返回 undefined。
 *
 * 只认 agent-cli 自己注入的那组开关，遇到其他参数（如 `-File`、`-EncodedCommand`）保守返回
 * undefined，调用方保留原文。
 */
export declare function extractPowerShellCommandScript(command: string): string | undefined;
export declare const POWERSHELL_EXIT_CODE_SUFFIX: string;
/** 剥掉 PowerShell 脚本中工具注入的前导与收尾，只留下用户脚本。 */
export declare function stripInjectedPowerShellScript(script: string): string;
/**
 * 把一条可能被工具包装过的命令行还原为用户视角的命令文本。识别不了时原样返回。
 *
 * 当前覆盖 agent-cli 的 PowerShell 注入形态：
 * `<exe> -NoProfile -NonInteractive -Command "<safe-delete prelude>\n<user>"`，
 * 以及本地 ConPTY 路径额外拼接的 `$_codebuddyPsSucceeded ... exit $_code` 收尾。
 * 其他（Bash 等）命令，以及用户自己写的未带注入内容的 `pwsh -Command ...`，原样返回。
 */
export declare function stripInjectedCommandWrapper(command: string): string;
