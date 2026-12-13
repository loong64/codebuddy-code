import { ProductManager } from '../../../../../product/lib/common/index.js';
import { EventProcessContext, EventProcessor } from '../event-protocol.js';
/**
 * 产品服务相关信息
 */
export declare class ProductInfoEventProcessor implements EventProcessor {
    protected readonly productManager: ProductManager;
    process({ event }: EventProcessContext): Promise<void>;
}
