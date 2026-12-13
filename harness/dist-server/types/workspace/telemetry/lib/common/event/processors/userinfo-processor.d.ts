import { UserinfoProvider } from '../../../../../runtime/lib/common/index.js';
import { EventProcessContext, EventProcessor } from '../event-protocol.js';
/**
 * 用户信息
 */
export declare class UserinfoEventProcessor implements EventProcessor {
    protected readonly userinfoProvider: UserinfoProvider;
    process({ event }: EventProcessContext): Promise<void>;
}
export declare class UserinfoModelEventProcessor implements EventProcessor {
    protected readonly userinfoProvider: UserinfoProvider;
    process({ event }: EventProcessContext): Promise<void>;
}
