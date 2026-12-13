/**
 * 统一的订阅和资源管理器
 * 用于防止内存泄漏，统一管理所有需要清理的资源
 */
import { Disposable } from '@celljs/core';
import { Subscription } from 'rxjs';
export interface DisposableResource {
    dispose(): void;
}
/**
 * 统一的订阅管理器
 * 负责管理和清理所有订阅、定时器和其他资源
 */
export declare class SubscriptionManager implements Disposable {
    private subscriptions;
    private disposables;
    private timers;
    private intervals;
    private isDisposed;
    /**
     * 添加RxJS订阅
     */
    addSubscription(subscription: Subscription): void;
    /**
     * 添加可销毁的资源
     */
    addDisposable(disposable: DisposableResource): void;
    /**
     * 添加定时器
     */
    addTimer(timer: NodeJS.Timeout): void;
    /**
     * 添加间隔定时器
     */
    addInterval(interval: NodeJS.Timeout): void;
    /**
     * 移除并取消订阅
     */
    removeSubscription(subscription: Subscription): void;
    /**
     * 移除并清理定时器
     */
    removeTimer(timer: NodeJS.Timeout): void;
    /**
     * 移除并清理间隔定时器
     */
    removeInterval(interval: NodeJS.Timeout): void;
    /**
     * 移除并清理可销毁资源
     */
    removeDisposable(disposable: DisposableResource): void;
    /**
     * 获取当前管理的资源统计
     */
    getStats(): {
        subscriptions: number;
        disposables: number;
        timers: number;
        intervals: number;
        isDisposed: boolean;
    };
    /**
     * 销毁所有管理的资源
     */
    dispose(): void;
    /**
     * 检查是否已销毁
     */
    get disposed(): boolean;
}
/**
 * 可销毁组件基类
 * 提供统一的资源管理能力
 */
export declare abstract class DisposableComponent implements Disposable {
    protected subscriptionManager: SubscriptionManager;
    private isDisposed;
    protected addSubscription(subscription: Subscription): void;
    protected addTimer(timer: NodeJS.Timeout): void;
    protected addInterval(interval: NodeJS.Timeout): void;
    protected addDisposable(disposable: DisposableResource): void;
    /**
     * 子类可重写此方法实现自定义清理逻辑
     */
    protected onDispose(): void;
    dispose(): void;
    protected get disposed(): boolean;
    /**
     * 获取资源统计信息
     */
    protected getResourceStats(): ReturnType<SubscriptionManager['getStats']>;
}
