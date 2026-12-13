/**
 * 保密等级
 * 数值越大，保密级别越高
 */
export declare enum SecurityLevel {
    /** 未设置 */
    Unset = -1,
    /** 非保密项目 */
    Public = 10,
    /** 秘密 */
    Secret = 80,
    /** 机密 */
    Confidential = 90,
    /** 绝密 */
    TopSecret = 100
}
/**
 * Git 项目信息
 */
export interface GitInfo {
    url: string;
    branch?: string;
    projectPath: string;
    isSubmodule?: boolean;
    submodulePath?: string;
    parentPath?: string;
}
/**
 * Git 仓库信息
 */
export interface GitRepositoryInfo {
    repositories: GitInfo[];
    activeRepository?: GitInfo;
    workspaceType: 'single' | 'multi-root' | 'folder';
}
/**
 * 安全检测结果
 */
export interface SecurityCheckResult {
    /** Git项目路径 */
    projectPath: string;
    /** 是否为敏感项目 */
    isSensitive: boolean;
    /** 保密等级 */
    confidentialLevel: SecurityLevel;
    /** 是否允许AI编码工具 */
    allowAICodingTool: boolean;
    /** 检测时间 */
    checkedAt: Date;
}
/**
 * Git 仓库扫描配置选项
 */
export interface GitScanOptions {
    /** 最大扫描深度 (默认: 3) */
    maxDepth?: number;
    /** 扫描超时时间 (毫秒, 默认: 10000) */
    timeout?: number;
    /** 最大扫描目录数量 (默认: 1000) */
    maxDirectories?: number;
    /** 是否使用快速模式 (仅扫描根目录和直接子目录) */
    fastMode?: boolean;
}
/**
 * Git 信息收集服务协议
 */
export interface GitInfoCollector {
    /**
     * 收集工作区中的Git仓库信息
     * @param forceRefresh 是否强制刷新 (忽略缓存)
     * @param options 扫描选项
     * @returns Git仓库信息，如果没有找到则返回null
     */
    collect(forceRefresh?: boolean, options?: GitScanOptions): Promise<GitRepositoryInfo | null>;
    /**
     * 检查当前工作区是否为Git仓库
     * @returns 是否为Git仓库
     */
    isGitRepository(): boolean;
    /**
     * 清除缓存
     */
    clearCache(): void;
}
/**
 * 安全检测服务协议
 */
export interface ISecurityCheckService {
    /**
     * 批量检测Git项目的安全性
     * @param gitInfos Git项目信息列表
     * @returns 安全检测结果列表
     */
    batchCheck(gitInfos: GitInfo[]): Promise<SecurityCheckResult[]>;
}
/**
 * 安全结果缓存服务协议
 */
export interface ISecurityResultCache {
    /**
     * 获取缓存的检测结果
     * @param projectPath 项目路径
     * @returns 缓存的检测结果，如果不存在或已过期则返回null
     */
    get(projectPath: string): SecurityCheckResult | null;
    /**
     * 设置缓存
     * @param result 检测结果
     */
    set(result: SecurityCheckResult): void;
    /**
     * 批量获取缓存结果
     * @param projectPaths 项目路径列表
     * @returns 缓存的结果映射
     */
    batchGet(projectPaths: string[]): Map<string, SecurityCheckResult>;
    /**
     * 清除所有缓存
     */
    clear(): void;
}
/**
 * Git 安全管理器协议
 */
export interface IGitSecurityManager {
    /**
     * 执行安全检测
     * @returns 安全检测结果，如果没有找到项目则返回null
     */
    checkSecurity(): Promise<SecurityCheckResult | null>;
}
/**
 * Git 安全管理器协议标识
 * 用于依赖注入
 */
export declare const IGitSecurityManager: unique symbol;
/**
 * 安全检测服务协议标识
 * 用于依赖注入
 */
export declare const ISecurityCheckService: unique symbol;
/**
 * 安全结果缓存服务协议标识
 * 用于依赖注入
 */
export declare const ISecurityResultCache: unique symbol;
/**
 * git repo collector
 */
export declare const GitInfoCollector: unique symbol;
