/**
 * 宿主指定的凭证文件绝对路径。由宿主在 spawn CLI 子进程时注入；不注入即沿用默认推导。
 * 名称与产品无关，任何宿主都可以使用。
 */
export declare const AUTH_FILE_PATH_ENV = "CODEBUDDY_AUTH_FILE_PATH";
/** 读取宿主指定的凭证文件路径；相对路径与 `setx` 写入的字面引号都直接忽略。 */
export declare function readAuthFilePathOverride(env?: Readonly<Record<string, string | undefined>>): string | undefined;
/** 宿主指定了凭证文件就用它，否则用默认推导出的路径。 */
export declare function resolveAuthFilePath(fallbackPath: string, env?: Readonly<Record<string, string | undefined>>): string;
