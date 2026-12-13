import type { ProductConfiguration } from './types/index.js';
/** 远端产品配置下发的单档 Auto 模型 ID。 */
export declare const AUTO_MODEL_ID = "auto";
/**
 * Auto 三档模型定义（Issue #82419）。
 *
 * 远端继续下发单档 `auto`，支持该能力的客户端再根据
 * `productFeatures.EnableAutoModelTiers` 展开，避免远端配置与客户端展示能力错配。
 */
export declare const AUTO_TIER_MODELS: readonly [{
    readonly credits: 'x0.21';
    readonly id: 'fast-model';
    readonly name: '快速';
    readonly vendor: 'f';
    readonly iconUrl: 'https://download.codebuddy.cn/model-icon/wb-fast.svg';
    readonly maxOutputTokens: 48000;
    readonly maxInputTokens: 200000;
    readonly supportsToolCall: true;
    readonly supportsImages: true;
    readonly maxAllowedSize: 200000;
    readonly supportsReasoning: true;
    readonly onlyReasoning: true;
    readonly temperature: 1;
    readonly reasoning: {
        readonly effort: 'medium';
        readonly summary: 'auto';
    };
    readonly isDefault: true;
    readonly descriptionEn: 'Prioritizes speed for simple tasks and quick answers';
    readonly descriptionZh: '优先响应速度，适合简单任务与快速问答';
}, {
    readonly credits: 'x0.65';
    readonly id: 'balanced-model';
    readonly name: '均衡';
    readonly vendor: 'f';
    readonly iconUrl: 'https://download.codebuddy.cn/model-icon/wb-balanced.svg';
    readonly maxOutputTokens: 48000;
    readonly maxInputTokens: 200000;
    readonly supportsToolCall: true;
    readonly supportsImages: true;
    readonly maxAllowedSize: 200000;
    readonly supportsReasoning: true;
    readonly onlyReasoning: true;
    readonly temperature: 1;
    readonly reasoning: {
        readonly effort: 'medium';
        readonly summary: 'auto';
    };
    readonly descriptionEn: 'Balances speed and quality for most everyday tasks';
    readonly descriptionZh: '兼顾速度与质量，适合大多数日常工作';
}, {
    readonly credits: 'x1.20';
    readonly id: 'deep-model';
    readonly name: '极致';
    readonly vendor: 'f';
    readonly iconUrl: 'https://download.codebuddy.cn/model-icon/wb-primary.svg';
    readonly maxOutputTokens: 48000;
    readonly maxInputTokens: 200000;
    readonly supportsToolCall: true;
    readonly supportsImages: true;
    readonly maxAllowedSize: 200000;
    readonly supportsReasoning: true;
    readonly onlyReasoning: true;
    readonly temperature: 1;
    readonly reasoning: {
        readonly effort: 'medium';
        readonly summary: 'auto';
    };
    readonly descriptionEn: 'Prioritizes depth and accuracy for complex analysis and high-stakes tasks';
    readonly descriptionZh: '优先深度与准确性，适合复杂分析和高要求任务';
}];
/** 三档模型 ID，顺序与 {@link AUTO_TIER_MODELS} 一致。 */
export declare const AUTO_TIER_MODEL_IDS: ("balanced-model" | "deep-model" | "fast-model")[];
/** 当前和历史 Auto 路由模型 ID。 */
export declare const AUTO_MODEL_IDS: ReadonlySet<string>;
/** 判断模型是否属于 Auto 自动路由。 */
export declare function isAutoModelId(modelId: string | undefined): boolean;
/**
 * 在任意模型列表中将单档 `auto` 就地替换为三档。
 * 不含 `auto` 时返回原引用，重复调用幂等。
 */
export declare function replaceAutoModelInList<T extends {
    readonly id: string;
}>(models: readonly T[], tierModels: readonly T[]): readonly T[];
/**
 * 把 ID 列表中的单档 `auto` 展平为三档 ID（保序去重）。
 * 不含 `auto` 时返回原引用。
 */
export declare function expandAutoModelIds(list: readonly string[] | undefined): readonly string[] | undefined;
/** 仅显式开启配置时才拆分 Auto；缺省或 false 均保留单档。 */
export declare function shouldReplaceAutoWithTierModels(product: ProductConfiguration | undefined): boolean;
/**
 * 将产品配置的 `models`、agent 白名单和可用模型中的单档 Auto 一致展开为三档。
 */
export declare function replaceAutoWithTierModels(config: ProductConfiguration): ProductConfiguration;
