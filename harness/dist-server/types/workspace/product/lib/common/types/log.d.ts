export interface LogConfiguration {
    /**
     * 日志输出策略
     * @see LogOutputStrategy
     * @default [LogOutputStrategy.Console, LogOutputStrategy.File]
     */
    output: LogOutputStrategy[];
    /**
     * 日志级别
     * @see LogLevel
     * @default LogLevel.Info
     */
    level?: keyof typeof LogLevel;
    /**
     * 编辑器控制台日志级别
     * @see LogLevel
     * @default LogLevel.Error
     */
    outputChannelLevel?: keyof typeof LogLevel;
    /**
     * 日志存储的最大保留天数
     * @default 10
     */
    maxRetention?: number;
    /**
     * 日志上传配置
     * 如果不配置表示不启用日志上传
     */
    upload?: LogUploadConfiguration;
}
export declare enum LogLevel {
    Verbose = 0,
    Debug = 1,
    Info = 2,
    Warning = 3,
    Error = 4
}
export declare const enum LogOutputStrategy {
    /** 控制台输出 */
    Console = "console",
    /** 文件输出 */
    File = "file"
}
export interface LogUploadConfiguration {
    /**
     *  日志上传间隔时间(秒)
     *  如果不配置表示不启用自动上传
     * */
    interval?: number;
    /**
     * 是否启用日志上传
     * @default false
     */
    enabled?: boolean;
    /**
     * 每日上传次数限制
     * @default 10
     */
    uploadLimitPerDay?: number;
    /**
     * 允许被动上传的环境列表
     * 不配置或为空数组则所有环境都允许被动上传
     * @example ['iOA', 'internal']
     */
    allowedEnvironments?: string[];
}
