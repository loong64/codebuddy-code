import { type ProductConfiguration } from '../../workspace/product/lib/common/index.js';
/** 标签常量的定义在 @genie/product；这里转出，保持本包对外导出的名字不变。 */
export { AICC_MODEL_LABEL_NAMESPACE, AICC_MODEL_LABEL_VALUE } from '../../workspace/product/lib/common/index.js';
type ProductLike = Pick<ProductConfiguration, 'models'> | undefined;
export interface AiccGateInput {
    modelId: string;
    /** 该模型在模型目录（product.models）里的 labels；目录里没有该模型或模型未配置 labels 时为 undefined。 */
    modelLabels: readonly string[] | undefined;
}
/**
 * 取模型目录（product.models）里 id 精确等于 modelId 的模型的 labels，与 ModelProvider.getModel 查模型配置同一口径。
 * 目录里没有该模型、或模型未配置 labels 时为 undefined（gate 按无标签处理）。
 */
export declare function readAiccModelLabels(product: ProductLike, modelId: string): readonly string[] | undefined;
/**
 * 运行时判定：模型不是 `custom-local:` 自定义模型 && 模型目录里该模型带 `enterprise:aicc` 标签。
 * 这条规则在 @genie/product 的 `isAiccModel`，与界面「机密版」标识（agent-ui 的 `isConfidentialModel`）共用同一份。
 * 本函数返回 false 即请求不加密：不要在这里给带标签的模型另加返回 false 的条件，否则界面仍显示「机密版」而请求走明文。
 * 要收窄范围就改共用规则（界面同步不显示），或像 AICC_UNAVAILABLE 那样在判定为真之后以失败收尾。
 * 端侧不再有独立的开关、环境 / 账号类型限制或模型 id 名单：某个账号能不能用 AICC 模型由服务端的模型目录与企业白名单
 * （同样只认 `enterprise:aicc` 标签）决定，目录里下发了带标签的模型就按 AICC 走；在目录里撤掉标签即可对该模型单独关闭。
 * `custom-local:` 前缀的用户自定义模型一律不视为 AICC 模型（即使碰巧带标签）。
 * 缺标签按未命中处理（不启用 AICC，请求不加密、直通），不是错误。
 */
export declare function evaluateAiccGate(input: AiccGateInput): boolean;
