import { type AbTestService } from '../../workspace/product/lib/common/index.js';
/**
 * 判断 agent-cli 直连腾讯云 MaaS（TokenHub / Token Plan）时是否注入 `x-source-*` 分账请求头。
 *
 * **默认关闭**，仅由产品特性开关 `ProductFeature.MaasSourceHeaders` 控制（每次调用实时读取，兼容 prewarm）：
 * 1. `AbTestService.feature(ProductFeature.MaasSourceHeaders, { enabled: false })`；
 * 2. 无 `AbTestService` 时回落当前会话 `QueryProduct` 的 `productFeatures.MaasSourceHeaders === true`；
 * 3. 其余情况或读取异常一律保守返回 `false`。
 */
export declare function isMaasSourceHeadersEnabled(abTestService?: AbTestService): Promise<boolean>;
