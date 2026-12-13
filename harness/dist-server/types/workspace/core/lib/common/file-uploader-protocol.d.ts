import { BehaviorSubject } from 'rxjs';
/**
 * 文件上传服务的依赖注入标识符
 * 用于在依赖注入容器中注册和获取文件上传服务实例
 */
export declare const FileUploadService: unique symbol;
/**
 * 文件上传服务接口
 * 提供统一的文件上传功能，支持多种上传器实现
 */
export interface FileUploadService {
    /**
     * 上传文件到指定的存储服务
     * @param filepaths 要上传的文件路径数组
     * @param options 上传配置选项
     * @returns 上传结果，包含成功状态和相关信息
     */
    upload(filepaths: string[], options: FileUploadOptions): Promise<FileUploadResult>;
}
/**
 * 重试策略类型
 */
export type RetryStrategy = 'exponential' | 'linear' | 'fixed';
/**
 * 上传进度详情
 */
export interface UploadProgress {
    /** 上传百分比 0-100 */
    percent: number;
    /** 已上传文件数 */
    uploaded: number;
    /** 总文件数 */
    total: number;
    /** 失败文件数 */
    failed: number;
    /** 当前上传的文件 */
    currentFile?: string;
}
/**
 * 文件上传配置选项
 * 包含上传过程中需要的各种参数和控制选项
 */
export interface FileUploadOptions {
    /** 用于取消上传操作的信号 */
    signal: AbortSignal;
    /** 可选的上传进度通知流 */
    uploadProgress$?: BehaviorSubject<UploadProgress>;
    /** 指定使用的上传器类型，如不指定则使用默认上传器 */
    uploader?: FileUploaders;
    /** 并发上传的文件数量限制，默认为 3 */
    concurrency?: number;
    /** 获取 COS 配置信息的 API 路径（COS 上传器专用） */
    cosInfoPath?: string;
    /** 文件的根路径，用于计算相对路径，默认为当前工作目录 */
    rootPath?: string;
    /** 上传超时时间（秒），默认为 5 分钟 */
    timeout?: number;
    /** 最大重试次数，默认 4 */
    maxRetries?: number;
    /** 重试退避策略，默认 exponential */
    retryStrategy?: RetryStrategy;
    /** 基础退避时间（毫秒），默认 1000 */
    baseBackoffMs?: number;
    /**
     * COS 上传模式下，自定义文件在远端 COS 的存储路径生成器
     * @param params 路径生成所需的参数
     * @param params.basePath COS 配置中的基础路径
     * @param params.relativePath 文件相对于 rootPath 的相对路径
     * @param params.absolutePath 文件的绝对路径
     * @returns 文件在 COS 中的完整路径（不包含 bucket 和 region），支持异步
     */
    cosPathGenerator?: (params: {
        basePath: string;
        relativePath: string;
        absolutePath: string;
    }) => string | Promise<string>;
}
/**
 * 文件上传器的依赖注入标识符
 * 用于在依赖注入容器中注册和获取具体的上传器实现
 */
export declare const FileUploader: unique symbol;
/**
 * 文件上传器接口
 * 定义了具体上传器实现需要提供的方法
 */
export interface FileUploader {
    /** 上传器的唯一名称标识 */
    readonly name: FileUploaders;
    /**
     * 检查当前上传器是否支持给定的上传选项
     * @param options 上传配置选项
     * @returns 是否支持该配置
     */
    support(options: FileUploadOptions): Promise<boolean>;
    /**
     * 执行文件上传操作
     * @param filepaths 要上传的文件路径数组
     * @param options 上传配置选项
     * @returns 上传结果
     */
    upload(filepaths: string[], options: FileUploadOptions): Promise<FileUploadResult>;
}
/**
 * 支持的文件上传器类型枚举
 * 定义了系统中可用的上传器类型
 */
export declare const enum FileUploaders {
    /** 腾讯云对象存储（Cloud Object Storage）上传器 */
    COS = "cos"
}
/**
 * 文件上传结果的基础接口
 * 所有上传器的返回结果都应该实现此接口
 */
export interface FileUploadResult {
    /** 上传是否成功 */
    success: boolean;
    /** 上传失败时的错误信息 */
    error?: string;
    /** 上传成功后的结果，远端存储的地址 */
    result?: string;
    /** 上传详情 */
    details?: FileUploadDetails;
}
/**
 * 文件上传详情
 */
export interface FileUploadDetails {
    /** 成功上传的文件列表 */
    uploaded: string[];
    /** 失败的文件列表及原因 */
    failed: Array<{
        file: string;
        error: string;
    }>;
    /** 总耗时（毫秒） */
    duration: number;
    /** 总文件数 */
    total: number;
}
