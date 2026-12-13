/**
 * 增强的内存清理服务
 * 针对长时间运行的轻微泄漏进行优化
 */
import { Application, ApplicationLifecycle } from '@celljs/core';
export declare class EnhancedMemoryCleanup implements ApplicationLifecycle<Application> {
    private subscriptionManager;
    private isEnabled;
    initialize(): void;
    private setupEnhancedCleanup;
    /**
     * 日志缓存清理
     */
    private performLogCleanup;
    /**
     * 深度内存清理
     */
    private performDeepCleanup;
    /**
     * 历史数据清理
     */
    private performHistoryCleanup;
    /**
     * 事件队列清理
     */
    private performEventCleanup;
    /**
     * 清理大型对象缓存
     */
    private clearLargeObjectCaches;
    /**
     * 清理闭包引用
     */
    private clearClosureReferences;
    /**
     * 检查是否应该执行清理
     */
    private shouldPerformCleanup;
    /**
     * 手动触发全面清理
     */
    performFullCleanup(): void;
    /**
     * 获取清理统计
     */
    getCleanupStats(): {
        enabled: boolean;
        activeTimers: number;
        lastCleanupTime: string;
    };
    onStart(): void;
    dispose(): void;
}
