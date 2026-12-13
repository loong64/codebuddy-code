import { CloudProductManager } from '../../../../../product/lib/common/index.js';
import { EventProcessContext, EventProcessor } from '../event-protocol.js';
/**
 * 云端配置
 */
export declare class CloudExperimentInfoEventProcessor implements EventProcessor {
    protected cloudProductManager: CloudProductManager;
    process({ event }: EventProcessContext): Promise<void>;
}
