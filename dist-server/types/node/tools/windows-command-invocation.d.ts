/**
 * Windows 下"实际被执行的程序"提取。
 *
 * Windows 安全名单（Windows LOLBins / PowerShell / cmd 等）只应按**命令位置上
 * 真正被启动的程序**判定，而不是按整条命令文本做子串匹配（issue #217546 / #212883）。
 *
 * 例：`echo csc`、`cat csc.txt`、`git log --grep=CSC`、`cd src/csc` 都不启动
 * csc.exe，不应命中 `csc` 名单；而 `csc a.cs`、`cmd; csc a.cs`、`xargs csc`、
 * `sh -c "csc a.cs"` 仍然要命中。
 *
 * 两种方言的解析来源不同：
 *   - bash：复用 `command-parser` 现有分层解析（纯 TS bash parser → shell-quote → regex），
 *     天然覆盖 pipeline / `&&` / `;` / 换行 / 子 shell / 命令替换。
 *   - powershell：本文件内的轻量 tokenizer（引号、反引号转义、`;#` 注释、`;|&(){}` 语句边界）。
 *
 * 两者都会展开"转发执行"的外壳（`xargs` / `timeout` / `env` / `command` 等）与嵌套
 * 解释器的 `-c` / `-Command` 字符串，保持此前整行匹配能覆盖的执行路径。
 */
export type CommandDialect = 'bash' | 'powershell';
/** 命令位置上被启动的一个程序。 */
export interface InvokedCommand {
    /** 去掉目录与 `.exe` 后缀、转小写后的程序名（如 `csc`）。 */
    name: string;
    /** 程序名之后尚未被解释的参数（引号已去除）。 */
    args: string[];
}
/**
 * 提取命令文本中所有"实际被执行的程序"（含外壳转发目标与嵌套解释器内容）。
 *
 * @returns 按出现顺序排列的程序列表；解析失败时返回空数组。
 */
export declare function collectInvokedCommands(commandText: string, dialect: CommandDialect): InvokedCommand[];
/**
 * 判断命令文本是否在命令位置上启动了指定程序（名字已归一化：小写、无目录、无 `.exe`）。
 */
export declare function invokesProgram(commandText: string, programNames: ReadonlySet<string>, dialect: CommandDialect): string | null;
/**
 * 归一化程序名：去词内成对引号，取 basename（含剥离驱动器前缀），去掉 `.exe`，转小写。
 */
export declare function normalizeProgramName(rawName: string): string;
