import { Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { LanguageModel, ProductConfiguration, ProductProvider, ProductProviderContext } from '../../workspace/product/lib/common/index.js';
/**
 * 从云端模型列表接口获取产品配置。
 * 使用内存缓存避免重复 API 调用，同时确保不会覆盖其他 Provider 追加的自定义模型。
 */
export declare class ModelsProductProvider implements ProductProvider {
    priority: number;
    protected readonly restOperations: RestOperations;
    protected readonly logger: Logger;
    protected readonly authenticationManager: AuthenticationManager;
    protected hasTriggeredSyncForEnterprise: boolean;
    protected cachedResult: ProductConfiguration | undefined;
    protected cacheExpireAt: number;
    /**
     * 失败/空响应后的退避截止时间。在此时间之前直接复用上一份结果，
     * 避免私有化后端持续返回空/异常时每轮 sync 都重打接口，
     * 进而让 ProductManager 反复判定配置变更并触发热循环（issue #52373）。
     */
    protected retryBackoffUntil: number;
    /** 连续失败次数，用于指数退避 */
    protected consecutiveFailures: number;
    /** 失败退避最小间隔 30s */
    protected static readonly MIN_FAILURE_BACKOFF_MS: number;
    /** 失败退避最大间隔 5min */
    protected static readonly MAX_FAILURE_BACKOFF_MS: number;
    protected init(): void;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
    /**
     * 兜底结果：优先复用上一份成功获取的配置，避免空响应导致 merge 后配置抖动。
     * 没有缓存时（首次启动、enterpriseId 未就绪等）返回空的 SmartMerge 配置。
     */
    protected getFallbackResult(): ProductConfiguration;
    /**
     * 记录一次失败/空响应并设置指数退避截止时间。
     */
    protected applyFailureBackoff(): void;
    protected processModelAgentRelations(config: ProductConfiguration, models?: LanguageModel[]): ProductConfiguration;
}
