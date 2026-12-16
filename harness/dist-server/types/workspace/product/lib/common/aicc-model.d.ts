/**
 * 模型目录里声明「这是 AICC 机密模型」的标签 `enterprise:aicc`，拆成命名空间与取值两段
 * （`LanguageModel.labels` 的每一项形如 `<namespace>:<value>`）。
 * labels 是多方共用的字段：这里只读 `enterprise` 命名空间，同命名空间的其他取值（如 `enterprise:selfhost`）与本判定无关。
 */
export declare const AICC_MODEL_LABEL_NAMESPACE = "enterprise";
export declare const AICC_MODEL_LABEL_VALUE = "aicc";
/**
 * 判定模型是否 AICC 机密模型：不是 `custom-local:` 自定义模型，且 labels 带 `enterprise:aicc`。
 * 缺标签、labels 不是数组（远端脏数据）都按未命中处理，不抛错。
 *
 * 端侧只有这一份规则，改动会同时影响两个使用方：
 * - CLI 是否加密：`evaluateAiccGate`（agent-cli，aicc-gate.ts）；
 * - 界面是否显示「机密版」标识：`isConfidentialModel`（agent-ui，model-confidential-label.ts）。
 * 服务端企业白名单认的是同一个标签，定义在 `services/pkg/aicc` 的 `Label`。
 */
export declare function isAiccModel(modelId: string, labels: unknown): boolean;
