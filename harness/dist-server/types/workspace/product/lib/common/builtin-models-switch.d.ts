import { ProductConfiguration } from './product-protocol.js';
/**
 * 环境变量：禁用「打包内置」的静态模型列表。
 *
 * 置为 truthy（1/true/yes/on）时，会从两个**本地静态来源**的产品配置里剥掉 `models`：
 * - `ClientProductProvider` 读取的 `product.json`
 * - `ClientInternetEnviromentProductProvider` 读取的 `product.<networkEnvironment>.json`
 *   （如 `product.internal.json` / `product.ioa.json`）
 *
 * 不影响其它模型来源——以下仍会正常出现在 `/model` 列表里：
 * - 云端接口模型（`ModelsProductProvider`，依赖 enterpriseId）
 * - 用户/项目级 `models.json` 自定义模型（`CustomModelsProductProvider`）
 * - 通过 `ACC_PRODUCT_CONFIG_V3` 注入的 `models`（V2/V1 的 models 本就被 EnvProductProvider 丢弃）
 *
 * 典型场景：专享版/自建网关用户只想看自己网关支持的模型，不想被打包默认列表干扰。
 */
export declare const ENV_KEY_CODEBUDDY_DISABLE_BUILTIN_MODELS = "CODEBUDDY_DISABLE_BUILTIN_MODELS";
/** 当前进程是否禁用内置静态模型列表。 */
export declare function isBuiltinModelsDisabled(): boolean;
/**
 * 若开关开启，则返回去掉 `models` 字段的浅拷贝；否则原样返回。
 *
 * 只剥离 `models`，**保留 `agents`**：agent.models 里指向被剥离模型 id 的条目，
 * 在 AgentManager.getModels 解析时找不到对应模型对象会被自动跳过（见 agent-manager.ts
 * `if (model && ...)`），因此不会产生"幽灵"列表项，无需在这里同步清理 agent.models。
 */
export declare function stripBuiltinModelsIfDisabled(config: ProductConfiguration): ProductConfiguration;
