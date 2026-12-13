export interface EnterpriseEditionAccountLike {
    enterpriseId?: string | null;
    type?: string | null;
}
export interface ResolveModelOptimizationEnabledOptions {
    /** 用户显式保存的选择；undefined 表示用户从未设置。 */
    explicitEnabled?: boolean;
    /** 当前产品的默认开启状态；undefined 表示配置缺失或尚未就绪，按开启处理。 */
    productDefaultEnabled?: boolean;
    isEnterpriseEdition: boolean;
    /** 企业策略强制关闭（见 `isModelOptimizationForcedOff`）；为 true 时无视用户显式选择。 */
    forcedOff?: boolean;
}
export interface ModelOptimizationForcedOffOptions {
    /** 产品形态开关 `ProductFeature.ForceModelOptimizationOff`（专享版 / 私有化）。 */
    productForcedOff?: boolean;
    /** 企业版账号（旗舰版 / 专享版 / 私有化，见 `isEnterpriseEditionAccount`）。 */
    isEnterpriseEdition: boolean;
}
/** 与 Desktop、Agent CLI 共用的企业版账号判定。 */
export declare function isEnterpriseEditionAccount(account?: EnterpriseEditionAccountLike | null): boolean;
/**
 * 「体验优化计划」是否被企业策略强制关闭（取值恒为关、设置项隐藏、无视用户此前的本地选择）。
 *
 * - 专享版 / 私有化：产品形态开关 `ForceModelOptimizationOff=true`
 * - SaaS 企业版（含旗舰版）：企业版账号
 */
export declare function isModelOptimizationForcedOff({ productForcedOff, isEnterpriseEdition, }: ModelOptimizationForcedOffOptions): boolean;
/**
 * 计算「帮助优化模型」的最终开启状态。
 *
 * 企业策略强制关闭时恒为 false；否则用户显式选择优先；未设置时企业版默认关闭，
 * 其余账号使用客户端产品默认值。产品默认值缺失或读取异常时默认开启。
 */
export declare function resolveModelOptimizationEnabled({ explicitEnabled, productDefaultEnabled, isEnterpriseEdition, forcedOff, }: ResolveModelOptimizationEnabledOptions): boolean;
