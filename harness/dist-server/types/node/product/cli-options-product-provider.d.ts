import { Logger } from '@celljs/core';
import { ProductConfiguration, ProductProvider, ProductProviderContext } from '../../workspace/product/lib/common/index.js';
import { CliProvider } from '../cli/cli-protocol';
/**
 * CLI选项产品提供者,将命令行选项转换为产品配置
 *
 * 标记为 volatile: CLI 参数是每次调用独立的，不应持久化到磁盘缓存，
 * 防止上一次调用的临时配置（如 --system-prompt）污染下一次调用。
 */
export declare class CliOptionsProductProvider implements ProductProvider {
    scope: 'runtime';
    priority: number;
    volatile: boolean;
    protected readonly logger: Logger;
    protected readonly cliProvider: CliProvider;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
    /**
     * 收集 system prompt 相关的命令行选项
     */
    private collectSystemPromptOptions;
    private parseAgentsOption;
    /**
     * 读取 system prompt 文件
     * - 支持相对路径(基于当前执行目录)
     * - 支持绝对路径
     * - 支持 ~ 开头的用户目录路径
     * - 文件不存在时记录错误并返回 undefined
     */
    private readSystemPromptFile;
}
