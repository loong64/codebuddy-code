import { type FileVersion, FileVersionUpdateStrategy, type FileVersionUpdateStrategyContext } from './checkpoint-protocol.js';
/**
 * 初始化策略
 * 优先级: 5 (最高)
 * 条件: 版本号为 0 (首次调用)，说明是新跟踪的文件的 2 种处理
 */
export declare class InitialVersionStrategy implements FileVersionUpdateStrategy {
    priority: number;
    private readonly logger;
    private readonly fileVersionStore;
    protected init(): void;
    matches(context: FileVersionUpdateStrategyContext): boolean;
    apply(context: FileVersionUpdateStrategyContext): Promise<FileVersion>;
}
/**
 * 无变更策略
 * 优先级: 4
 * 条件: 文件不存在 && 备份不存在，说明文件已被删除且没有处理
 */
export declare class NoChangeStrategy implements FileVersionUpdateStrategy {
    priority: number;
    matches(context: FileVersionUpdateStrategyContext): boolean;
    apply(context: FileVersionUpdateStrategyContext): Promise<FileVersion>;
}
/**
 * 文件删除策略
 * 优先级: 3
 * 条件: 文件不存在 && 备份存在，说明文件已被删除
 */
export declare class FileDeletedStrategy implements FileVersionUpdateStrategy {
    priority: number;
    private readonly logger;
    protected init(): void;
    matches(context: FileVersionUpdateStrategyContext): boolean;
    apply(context: FileVersionUpdateStrategyContext): Promise<FileVersion>;
}
/**
 * 备份文件创建策略
 * 优先级: 2
 * 条件: 文件存在 && 备份不存在，说明是已跟踪文件重新创建
 */
export declare class FileCreatedStrategy implements FileVersionUpdateStrategy {
    priority: number;
    private readonly logger;
    private readonly fileVersionStore;
    protected init(): void;
    matches(context: FileVersionUpdateStrategyContext): boolean;
    apply(context: FileVersionUpdateStrategyContext): Promise<FileVersion>;
}
/**
 * 文件修改策略
 * 优先级: 1 (最低)
 * 条件: 文件存在 && 备份存在
 */
export declare class FileModifiedStrategy implements FileVersionUpdateStrategy {
    priority: number;
    private readonly logger;
    private readonly fileVersionStore;
    protected init(): void;
    matches(context: FileVersionUpdateStrategyContext): boolean;
    apply(context: FileVersionUpdateStrategyContext): Promise<FileVersion>;
}
