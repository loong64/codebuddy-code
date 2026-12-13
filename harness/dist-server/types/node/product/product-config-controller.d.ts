import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
/**
 * 产品配置 REST 控制器
 *
 * 提供全局产品配置的 HTTP 接口，供 Desktop UI 在无会话上下文时获取配置。
 *
 * 调用链路：
 *   Desktop UI → RestClient.getProductConfiguration()
 *     → GET /api/v1/product/config
 *     → ProductConfigController.getProductConfig()
 *     → ProductManager.waitConfiguration()
 */
export declare class ProductConfigController {
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    /**
     * GET /api/v1/product/config
     *
     * 等待产品配置合并完成后返回完整配置。
     *
     * issue #78178：此端点此前完全无鉴权检查，无凭据即可读取完整产品配置
     * （含模型清单、endpoint 等）。鉴权现由全局 GatewayGlobalAuthMiddleware
     * （issue #81089）统一执行。
     */
    getProductConfig(): Promise<void>;
}
