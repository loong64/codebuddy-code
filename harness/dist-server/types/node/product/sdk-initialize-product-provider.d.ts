import { Logger } from '@celljs/core';
import { ProductConfiguration, ProductProvider, ProductProviderContext } from '../../workspace/product/lib/common/index.js';
import { SdkInitializeStateService } from '../control-signal/control-signal-protocol';
/**
 * 把 SDK initialize control_request 传入的 system prompt / agents 配置注入到产品配置中。
 * 行为与 CliOptionsProductProvider 处理 --system-prompt / --agents 一致。
 *
 * 与 CliOptionsProductProvider 同优先级（OPTIONS）且 volatile —— 每次调用独立，不缓存。
 */
export declare class SdkInitializeProductProvider implements ProductProvider {
    scope: 'runtime';
    priority: number;
    volatile: boolean;
    protected readonly logger: Logger;
    protected readonly sdkInitializeState: SdkInitializeStateService;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
}
