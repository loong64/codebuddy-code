import { Disposable, Logger as CellJSLogger } from '@celljs/core';
import { FileUploadResult } from '../../../../core/lib/common/index.js';
import { IDEType, LogLevel } from '../../../../product/lib/common/index.js';
export declare const Logger: symbol;
export type Logger = CellJSLogger;
export declare const LoggerStorageService: unique symbol;
export interface LoggerStorageService {
    /**
     * 存储日志
     * @param message 日志消息
     * @param level 日志级别
     */
    store(message: string, level: LogLevel): Promise<void>;
    /**
     * 清空日志
     */
    flush(): Promise<void>;
    /**
     * 同步清空日志。用于进程退出钩子（`process.on('exit')`）等只能跑同步代码的场景：
     * 当 CLI 子进程被 SIGTERM/kill（如 SDK spawn headless CLI 后 process.kill()）时，
     * 异步 {@link flush} 会被框架的同步 `process.exit()` 抢先终止而来不及落盘。
     */
    flushSync(): void;
    /**
     * 同步写一条日志并立即落盘（push + {@link flushSync}）。
     *
     * 普通 {@link store} 是 `async` 且在 `await enabled()` **之后**才 push pendingLogs，
     * 所以在崩溃/退出钩子里「`logger.error()` 后紧跟同步 flush」会因为那一行还没进
     * pendingLogs 而丢失。`storeSync` 同步 push 后立刻 flushSync，保证这条诊断在进程
     * 被强杀前确实写进 `~/.codebuddy/logs`。
     *
     * 仅供进程级"最后时刻"诊断（uncaughtException / unhandledRejection / 信号 / 孤儿 TTY）
     * 使用——它**有意跳过**异步的 `enabled()` 配置门禁，因为这类退出诊断必须留证。
     */
    storeSync(message: string, level: LogLevel): void;
    /**
     * 检索日志
     * @param dateRange 日期范围
     * @param options 检索选项
     * @param options.extraPaths 额外的日志路径
     * @param options.allWorkspaces 是否检索所有工程的日志，默认 false，仅检索当前工程的日志
     * @param options.maxRawSize zip 打包前原始文件总大小上限（字节），超过上限时优先保留最新日志
     */
    retrieve(dateRange: DateRange, options?: {
        extraPaths?: string[];
        allWorkspaces?: boolean;
        maxRawSize?: number;
    }): Promise<zipUrl>;
    /**
     * 获取日志存储路径
     */
    get storagePath(): string;
}
export declare const LoggerStoragePathProvider: unique symbol;
export interface LoggerStoragePathProvider {
    provide(): string;
}
export declare const LogDeletionGuard: unique symbol;
/**
 * 可选的日志目录删除前置钩子。宿主可实现此接口，在 {@link LoggerStorageService} 删除
 * 过期日志目录前释放该目录上可能存在的额外保护（如 Windows ACL deny-delete），保证
 * 清理动作不会被宿主自己设的保护挡住。未注入时安全降级为不做任何事。
 */
export interface LogDeletionGuard {
    /**
     * 在删除 dirPath 之前调用。实现应 best-effort、失败静默，不抛出异常。
     */
    release(dirPath: string): Promise<void>;
}
export type Log = string;
export type zipUrl = string;
export declare const DEFAULT_WORKSPACE_PATH = "unknown-workspace";
export declare const LoggerExtraUploadPathsProvider: unique symbol;
/**
 * 提供额外的日志上传路径，默认我们只插件本身的日志，如果需要上传其他路径的日志（如 JetBrains 编辑器本身日志），可以实现该接口
 */
export interface LoggerExtraUploadPathsProvider {
    provide(): Promise<string[]>;
}
export declare const LoggerUploadService: unique symbol;
export interface LoggerUploadService {
    enabled(): Promise<boolean>;
    /**
     * 上传日志
     * @param dateRange 日期范围
     * @param options {@link LoggerUploadOptions}
     */
    upload(dateRange: DateRange, options: LoggerUploadOptions): Promise<LoggerUploadResult>;
    /**
     * 启动自动上传检查
     * @param interval 检查间隔时间，单位为秒
     */
    startAutoUploadCheck(interval?: number): Promise<Disposable>;
}
export interface LoggerUploadOptions {
    /**
     * 中止信号
     */
    signal: AbortSignal;
    /**
     * 是否上传所有工作区的日志，如果设置为 false，仅上传当前工作区的日志
     * @default false
     */
    allWorkspaces?: boolean;
    /**
     * 是否收集额外的日志（如编辑器本身日志）
     * 额外的日志文件路径由 {@link LoggerExtraUploadPathsProvider} 提供
     * @default true
     */
    collectExtraLogs?: boolean;
}
export type DateStr = `${number}-${number}-${number}`;
/**
 * 日期范围
 */
export interface DateRange {
    /** 开始日期（包含） */
    start: DateStr;
    /** 结束日期（包含） */
    end: DateStr;
}
export type LoggerUploadResult = FileUploadResult;
export declare const LoggerUploadAPIService: unique symbol;
export interface LoggerUploadAPIService {
    /**
     * 通知服务端上传结果
     * @param taskId 任务 ID
     * @param status 上传结果状态
     * @param downloadURL 日志下载地址（COS URL）
     * @param errMsg 错误信息（失败时）
     */
    informUploadResult(taskId: string, status: 'finished' | 'failed', downloadURL?: string, errMsg?: string): Promise<void>;
    /**
     * 获取待处理的日志上传任务列表
     * @returns 返回上传任务列表
     */
    getUploadTasks(): Promise<LoggerUploadTasksResponse>;
}
/**
 * 日志上传任务状态
 */
export type LoggerUploadTaskStatus = 'pending' | 'processing' | 'finished' | 'failed';
/**
 * 日志信息
 */
export interface LogInfo {
    /** 用户 ID */
    uid: string;
    /** 客户端类型 */
    clientType: IDEType;
    /** 日期范围 */
    dates: [DateStr, DateStr];
    /** 日志在 COS 中的路径 */
    path: string;
}
/**
 * 日志上传任务
 */
export interface LoggerUploadTask {
    /** 任务 ID */
    taskId: string;
    /** 任务状态 */
    status: LoggerUploadTaskStatus;
    /** 任务创建者 */
    creator: string;
    /** 下载 URL */
    downloadURL: string;
    /** 错误信息 */
    errMsg?: string;
    /** 创建时间 */
    createTime: string;
    /** 更新时间 */
    updateTime: string;
    /** 有效期（天数） */
    lifeSpan: number;
    /** 过期时间 */
    expiredTime: string;
    /** 日志信息 */
    logInfo: LogInfo;
}
/**
 * 日志上传任务列表响应
 */
export interface LoggerUploadTasksResponse {
    /** 任务总数 */
    total: number;
    /** 任务列表 */
    tasks: LoggerUploadTask[];
}
