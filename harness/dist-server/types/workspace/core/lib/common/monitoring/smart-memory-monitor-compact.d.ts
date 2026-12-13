/**
 * 智能内存监控系统 - 紧凑版
 * 满足用户需求：基线、阈值检测、紧急模式、Aegis 上报、每日限制
 */
import { Logger } from '@celljs/core';
export interface MemorySnapshot {
    timestamp: number;
    heapUsed: number;
    heapTotal: number;
    rss: number;
    external: number;
    pid: number;
    environment: 'production' | 'development';
}
export declare enum MonitoringMode {
    NORMAL = "normal",
    EMERGENCY = "emergency",
    DISABLED = "disabled"
}
export declare enum AlertLevel {
    WARNING = "warning",
    CRITICAL = "critical",
    RECOVERED = "recovered"
}
export interface AegisReport {
    type: 'memory_alert' | 'memory_leak' | 'memory_recovered';
    level: AlertLevel;
    data: {
        baseline: MemorySnapshot;
        current: MemorySnapshot;
        growth: number;
        consecutiveAlerts: number;
        mode: MonitoringMode;
    };
    timestamp: number;
}
export type AegisReportCallback = (report: AegisReport) => void;
export declare class SmartMemoryMonitor {
    private subscriptionManager;
    private baseline;
    private currentMode;
    private monitoringInterval;
    private monitoringDisposable;
    private consecutiveAlerts;
    private emergencyRecoveryCount;
    private lastReportTime;
    get logger(): Logger;
    private aegisReportCallback;
    private readonly config;
    private environment;
    constructor();
    start(aegisCallback?: AegisReportCallback): void;
    stop(): void;
    /**
     * 清理当前的监控定时器
     */
    private clearCurrentMonitoring;
    private detectEnvironment;
    private establishBaseline;
    private startNormalMonitoring;
    private startEmergencyMonitoring;
    private performMemoryCheck;
    private performEmergencyCheck;
    private confirmMemoryLeak;
    private exitEmergencyMode;
    private captureMemorySnapshot;
    private reportToAegis;
    private isWithinDailyLimit;
    private formatMemorySize;
    getStatus(): unknown;
}
