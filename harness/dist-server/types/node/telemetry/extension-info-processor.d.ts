import { ClientInfoProvider } from '../../workspace/product/lib/common/index.js';
import { EventProcessContext, EventProcessor } from '../../workspace/telemetry/lib/common/index.js';
/**
 * 扩展插件相关信息
 */
export declare class ExtensionInfoEventProcessor implements EventProcessor {
    protected clientInfoProvider: ClientInfoProvider;
    process({ event }: EventProcessContext): Promise<void>;
}
export declare class ExtensionInfoModelEventProcessor implements EventProcessor {
    protected clientInfoProvider: ClientInfoProvider;
    process({ event }: EventProcessContext): Promise<void>;
}
