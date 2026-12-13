import { Logger } from '../../logger/index.js';
import { EventProcessContext, EventProcessor } from '../event-protocol.js';
export declare function resolveTimezone(logger?: Logger): string | undefined;
/**
 * 在标准 `/v2/report` 事件上注入客户端 IANA 时区。
 */
export declare class TimezoneEventProcessor implements EventProcessor {
    protected readonly logger?: Logger;
    process({ event }: EventProcessContext): Promise<void>;
}
