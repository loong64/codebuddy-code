/**
 * 内存监控服务
 * 提供内存使用情况监控、泄漏检测和自动清理功能
 */
import { Logger } from '@celljs/core';
export interface MemoryUsage {
    rss: number;
    heapTotal: number;
    heapUsed: number;
    external: number;
    arrayBuffers: number;
}
export interface MemoryStats {
    usage: MemoryUsage;
    timestamp: number;
    heapUsedMB: number;
    heapTotalMB: number;
    memoryPressure: 'low' | 'medium' | 'high' | 'critical';
}
export interface MemoryThresholds {
    mediumMB: number;
    highMB: number;
    criticalMB: number;
}
export interface MemoryMonitorOptions {
    intervalMs?: number;
    thresholds?: Partial<MemoryThresholds>;
    enableAutoCleanup?: boolean;
    maxHistorySize?: number;
}
/**
 * 内存监控器单例
 */
export declare class MemoryMonitor {
    private static instance;
    private subscriptionManager;
    private listeners;
    private cleanupHandlers;
    private historyStats;
    get logger(): Logger;
    private readonly defaultThresholds;
    private readonly options;
    private isMonitoring;
    private constructor();
    static getInstance(options?: MemoryMonitorOptions): MemoryMonitor;
    /**
     * 开始内存监控
     */
    startMonitoring(): void;
    /**
     * 停止内存监控
     */
    stopMonitoring(): void;
    /**
     * 收集内存统计信息
     */
    private collectMemoryStats;
    /**
     * 获取内存使用情况
     */
    private getMemoryUsage;
    /**
     * 计算内存压力级别
     */
    private calculateMemoryPressure;
    /**
     * 处理内存统计信息
     */
    private processMemoryStats;
    /**
     * 添加到历史记录
     */
    private addToHistory;
    /**
     * 通知所有监听器
     */
    private notifyListeners;
    /**
     * 记录内存统计日志
     */
    private logMemoryStats;
    /**
     * 处理自动清理
     */
    private handleAutoCleanup;
    /**
     * 触发清理操作
     */
    private triggerCleanup;
    /**
     * 注册内存使用监听器
     */
    onMemoryUsage(listener: (stats: MemoryStats) => void): () => void;
    /**
     * 注册清理处理器
     */
    registerCleanupHandler(handler: () => void): () => void;
    /**
     * 获取当前内存统计
     */
    getCurrentStats(): MemoryStats;
    /**
     * 获取内存历史记录
     */
    getHistory(): MemoryStats[];
    /**
     * 获取内存趋势分析
     */
    getMemoryTrend(minutes?: number): {
        trend: 'increasing' | 'decreasing' | 'stable';
        averageUsageMB: number;
        peakUsageMB: number;
        samples: number;
    };
    /**
     * 手动触发清理
     */
    manualCleanup(aggressive?: boolean): void;
    /**
     * 获取监控状态
     */
    isActive(): boolean;
    /**
     * 销毁监控器
     */
    dispose(): void;
}
