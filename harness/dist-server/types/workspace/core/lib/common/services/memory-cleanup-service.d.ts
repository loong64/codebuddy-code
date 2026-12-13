/**
 * 全局内存清理服务
 * 集成内存监控和自动清理功能
 */
import { Application, ApplicationLifecycle, Logger } from '@celljs/core';
import { MemoryMonitor, MemoryStats } from '../monitoring/memory-monitor.js';
import { SubscriptionManager } from '../utils/subscription-manager.js';
declare global {
    interface Window {
        disableMemoryManagement?: boolean;
        memoryManagementControl?: {
            disable(): void;
            enable(): void;
            status(): {
                memoryManagementEnabled: boolean;
                developerMode: boolean;
                detailedMonitoring: boolean;
            };
            help(): void;
        };
    }
}
export interface CacheManager {
    clear(): void;
    purgeStale?(): void;
    getStats?(): {
        size: number;
        max?: number;
    };
}
export declare class MemoryCleanupService implements ApplicationLifecycle<Application> {
    protected readonly logger: Logger;
    private memoryMonitor?;
    private smartMemoryMonitor?;
    private subscriptionManager;
    private cacheManagers;
    private subscriptionManagers;
    private developerModeManager?;
    private cleanupCount;
    private lastCleanupTime;
    private isDeveloperMode;
    private disableMonitoring;
    /**
     * 检查是否为 VSCode 开发者模式
     * 只通过 DeveloperModeManager 判断
     */
    private checkDeveloperMode;
    /**
     * 检查内存管理服务是否应该启用
     */
    private shouldEnableMemoryManagement;
    /**
     * 初始化 DeveloperModeManager（安全获取）
     */
    private initializeDeveloperModeManager;
    initialize(): void;
    /**
     * 设置全局控制函数
     */
    private setupGlobalControls;
    /**
     * 初始化基础清理服务（所有环境）
     */
    private initializeBasicCleanup;
    /**
     * 初始化智能内存监控（所有环境）
     */
    private initializeSmartMonitoring;
    /**
     * 初始化详细监控服务（仅开发者模式）
     */
    private initializeDetailedMonitoring;
    /**
     * 基础内存压力检测（生产环境使用）
     */
    private performBasicMemoryCheck;
    /**
     * 处理内存压力（仅开发者模式使用）
     */
    private handleMemoryPressure;
    /**
     * 注册缓存管理器
     */
    registerCacheManager(manager: CacheManager): () => void;
    /**
     * 注册订阅管理器
     */
    registerSubscriptionManager(manager: SubscriptionManager): () => void;
    /**
     * 执行轻量清理
     */
    private performLightCleanup;
    /**
     * 执行标准清理
     */
    private performCleanup;
    /**
     * 执行激进清理
     */
    private performAggressiveCleanup;
    /**
     * 强制垃圾回收
     */
    private forceGarbageCollection;
    /**
     * 更新清理统计
     */
    private updateCleanupStats;
    /**
     * 获取服务统计信息
     */
    getStats(): {
        cleanupCount: number;
        lastCleanupTime: number;
        memoryStats?: MemoryStats;
        cacheManagers: number;
        subscriptionManagers: number;
        memoryTrend?: ReturnType<MemoryMonitor['getMemoryTrend']>;
    };
    /**
     * 手动触发清理
     */
    manualCleanup(type?: 'light' | 'standard' | 'aggressive'): void;
    /**
     * 获取内存监控器实例
     * 注意：在生产环境下可能返回undefined
     */
    getMemoryMonitor(): MemoryMonitor | undefined;
    /**
     * 检查服务状态
     */
    getServiceStatus(): {
        isDeveloperMode: boolean;
        memoryManagementEnabled: boolean;
        detailedMonitoringEnabled: boolean;
        memoryMonitorAvailable: boolean;
    };
    /**
     * 应用启动时调用
     */
    onStart(): void;
    /**
     * 清理所有资源
     */
    dispose(): void;
}
