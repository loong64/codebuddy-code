import { Application, ApplicationLifecycle, Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { ProductManager } from '../product-protocol.js';
import { ClientInfo, ClientInfoProvider } from './client-info-protocol.js';
/**
 * 将 User-Agent 片段清洗为 ASCII 安全字符串：
 * - 移除非 ASCII 字符（U+0080 及以上，含中文）。
 * - 移除 ASCII 控制字符（\x00-\x1F、\x7F）与空白，避免破坏 UA 分段结构。
 * - 折叠清洗后产生的多余空白。
 *
 * 返回空字符串表示该片段清洗后无有效内容（调用方应丢弃该片段）。
 */
export declare function sanitizeUserAgentSegment(segment: string): string;
/**
 * 构建专享版 / 私有化场景下的产品名 UA 片段。
 *
 * 产品名来源优先级（每一级都做 ASCII 清洗兜底，任何情况下都不会把中文写进 header）：
 *   1. `productNameEn` —— 按企业/租户区分的品牌英文名（如 "China Resources Office"），
 *      能在服务端 UA 中区分不同专享版客户，是首选。
 *   2. `applicationName` —— 打包期固定的英文标识（如 "workbuddy-custom"），同一份定制包
 *      所有企业相同，作为 productNameEn 缺失时的回退。
 *   3. `productName` 的 ASCII 清洗结果 —— 最终兜底，剔除中文后可能为空。
 *
 * @returns 形如 `China Resources Office/5.3.11` 的片段；无有效产品名时返回空字符串。
 */
export declare function buildAsciiSafeProductSegment(clientInfo: Partial<ClientInfo>): string;
export declare class UserAgentHttpInterceptor implements ApplicationLifecycle<Application> {
    protected clientInfoProvider: ClientInfoProvider;
    protected readonly productManager: ProductManager;
    protected readonly restOperations: RestOperations;
    protected readonly logger: Logger;
    initialize(): void;
    /**
     * 判断当前是否为专享版（Cloud-Hosted）或私有化（Self-Hosted）部署。
     * 仅这两类部署启用 UA 的 ASCII 兜底逻辑，SaaS 保持原有行为。
     */
    protected isAsciiSafeDeployment(): boolean;
    private buildUserAgent;
}
