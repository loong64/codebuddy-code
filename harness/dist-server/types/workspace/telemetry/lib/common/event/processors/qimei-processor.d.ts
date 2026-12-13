import { EventProcessContext, EventProcessor } from '../event-protocol.js';
import { QimeiDetector } from '../qimei-detector-protocol.js';
/**
 * 在每条标准埋点和模型上报事件上同步注入 QIMEI36。
 */
export declare class QimeiEventProcessor implements EventProcessor {
    protected readonly detector?: QimeiDetector;
    process({ event }: EventProcessContext): Promise<void>;
}
