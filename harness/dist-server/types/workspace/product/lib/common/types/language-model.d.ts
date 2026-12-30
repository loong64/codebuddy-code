import type { ModelCatalogCompat, ThinkingLevelMap } from '../model-catalog/types.js';
export type { ThinkingLevelMap } from '../model-catalog/types.js';
/** 图片进入模型的方式：直传主模型 / 识图转述 / 不接收。 */
export type ModelImageInputMode = 'direct' | 'relay' | 'omit';
/**
 * 推理强度等级。共享契约全集（Issue #12554）。
 *
 * 设计原则：
 * - 这是"共享契约的全集"，不等于每个模型都展示全部档位；
 *   具体某个模型可展示的档位由 {@link ModelReasoning.supportedEfforts} 决定。
 * - 不要把"关闭思考"放进 enum；关闭思考用 `isThinking=false` 表示，
 *   运行时不传 `reasoning_effort`。
 * - 厂商私有字段（如 `no_think`/`none`/`disabled`）由后端做映射，
 *   前端不暴露为统一 enum。
 */
export type ReasoningEffortLevel = 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
/**
 * 校验任意值是否为合法的 {@link ReasoningEffortLevel}。
 *
 * 用于 ACP/CLI 边界与配置文件入口的运行时守卫，
 * 避免笔误（如 'High'、'Max '）传入底层。
 */
export declare const VALID_REASONING_EFFORTS: readonly ReasoningEffortLevel[];
export declare function normalizeReasoningEffort(value: unknown): ReasoningEffortLevel | undefined;
export interface ModelContextWindow {
    /**
     * UI 可展示的上下文预算档位（token 数），如 [200000, 1000000]。
     * 未配置或少于 2 档 = 不展示选择器，运行时继续按 maxInputTokens 旧口径。
     */
    supportedLengths?: ReadonlyArray<number>;
    /**
     * 默认上下文预算档位（token 数），如 200000。
     * 必须落在 supportedLengths 内；多档模型非法时运行时 fail-closed 到最小合法档。
     */
    defaultLength?: number;
}
/** 视频生成能力声明（VideoGen 使用），由产品配置按模型下发。 */
export interface ModelVideoGeneration {
    /** 支持的分辨率档位，如 ['768P', '2K'] */
    resolutions?: ReadonlyArray<string>;
    /** 默认分辨率档位；应落在 resolutions 内 */
    defaultResolution?: string;
    /** 离散的视频时长（秒）；非空时优先于 minSeconds/maxSeconds */
    supportedSeconds?: ReadonlyArray<number>;
    /** 支持的最短视频时长（秒）；与 maxSeconds 成对声明 */
    minSeconds?: number;
    /** 支持的最长视频时长（秒）；与 minSeconds 成对声明 */
    maxSeconds?: number;
    /** 默认视频时长；应落在离散值或连续范围内 */
    defaultSeconds?: number;
    /** 支持的画幅 */
    aspectRatios?: ReadonlyArray<string>;
    /** 默认画幅；应落在 aspectRatios 内 */
    defaultAspectRatio?: string;
    /** Prompt 最大字符数 */
    maxPromptLength?: number;
    /** 最大参考视频数量，0 表示不支持 */
    maxReferenceVideos?: number;
    /** 最大参考图片数量，0 表示不支持 */
    maxReferenceImages?: number;
    /** 最大参考音频数量，0 表示不支持 */
    maxReferenceAudios?: number;
    /** 各类参考素材合计数量上限，0 表示不支持参考素材 */
    maxReferenceMaterials?: number;
    /** 是否允许同时使用多种参考素材 */
    allowMixedReferenceMaterials?: boolean;
    /** 声音能力：可切换、固定开启或不支持 */
    audioMode?: 'switchable' | 'always-on' | 'unsupported';
    /** 用户未指定时是否默认生成声音 */
    defaultEnableAudio?: boolean;
    /** 是否支持首帧 */
    supportsFirstFrame?: boolean;
    /** 是否支持同时指定首尾帧 */
    supportsFirstLastFrame?: boolean;
    /** 尾帧是否必须与首帧同时提供 */
    lastFrameRequiresFirstFrame?: boolean;
    /** 首尾帧是否与参考素材互斥 */
    framesExclusiveWithReferenceMaterials?: boolean;
    /** 参考音频是否必须搭配图片或视频素材 */
    referenceAudioRequiresVisualMaterial?: boolean;
}
export interface ModelReasoning {
    /**
     * @deprecated 使用 {@link defaultEffort} 替代；保留仅为向后兼容旧 product config。
     *
     * Constrains effort on reasoning for [reasoning models](https://platform.openai.com/docs/guides/reasoning).
     * Reducing reasoning effort can result in faster responses and fewer tokens used on reasoning in a response.
     */
    effort?: ReasoningEffortLevel;
    /**
     * 该模型在 UI 中默认的思考强度。优先级高于 {@link effort}。
     *
     * 选择优先级：
     *   用户显式选择 > defaultEffort > effort > 由产品配置在 supportedEfforts 中给出的默认档位 > legacy 'high' 兜底
     */
    defaultEffort?: ReasoningEffortLevel;
    /**
     * 该模型在 UI 可展示的强度档位列表（仅 UI 展示用，与 {@link thinkingLevelMap} 不同维度）。
     *
     * - 未配置或为空数组 = 仅支持"开关"，不支持多档（开启时按 defaultEffort 兜底）；
     * - 包含 1 个及以上档位 = 在二级菜单中按顺序渲染单选；
     * - 不要把 {@link thinkingLevelMap} 误用为 supportedEfforts：前者是"effort → 上游字面量"的请求层翻译表（由 thinking-effort-translator 处理），后者是"UI 可展示档位"。
     */
    supportedEfforts?: ReadonlyArray<ReasoningEffortLevel>;
    /**
     * A summary of the reasoning performed by the model.
     * This can be useful for debugging and understanding the model's reasoning process.
     * One of `auto`, `concise`, or `detailed`.
     */
    summary?: 'auto' | 'concise' | 'detailed';
    /**
     * 当前模型是否提供"关闭思考"入口。默认 `true`（向后兼容）。
     *
     * 设为 `false` 的场景（Issue #12554 §0.3 矛盾 2 决策 / §3.6）：
     *   走 Responses API 的模型（如 GPT-5 全系列等）产品口径为"不支持关闭思考过程"。
     *   客户端应在 UI / ACP / 设置面板等所有入口隐藏 Off 开关，
     *   不尝试通过空 `reasoning_effort` 字符串去表达关闭——OpenAI SDK 不接受该值。
     *
     * 与 {@link LanguageModel.onlyReasoning} 的区别（UI 都映射到"不展示 Off"，
     * 但语义来源不同）：
     *   - onlyReasoning=true：模型天然只有 reasoning 模式（产品语义）；
     *   - canDisableThinking=false：模型本可关闭，但当前产品口径下不提供 Off 入口（客户端能力声明）。
     */
    canDisableThinking?: boolean;
}
/**
 * 模型运营活动展示配置（Issue #57623）。
 *
 * ⚠️ 这是 `@genie/agent-provider.ModelPromotion` 的 shape 镜像，字段必须保持一致。
 * 不在此处直接 import `@genie/agent-provider` 的原因：会引入反向依赖（product 是上层），
 * 与 {@link ModelReasoning} 同款处理。任一处改动需同步另两处（agent-provider / cb-chat-ui）。
 */
export type ModelPromotionKind = 'discount' | 'new_model' | 'recommendation' | 'free_trial';
export interface ModelPromotionBadge {
    readonly label: string;
    readonly shortLabel?: string;
    /** 英文 badge 文案；缺省回退 label */
    readonly labelEn?: string;
    readonly shortLabelEn?: string;
    readonly icon?: string;
    readonly color?: string;
    readonly display?: 'always' | 'activeOnly';
}
export interface ModelPromotionDailyWindow {
    readonly start: string;
    readonly end: string;
}
export interface ModelPromotionSchedule {
    readonly timezone?: string;
    readonly daily?: readonly ModelPromotionDailyWindow[];
    readonly validFrom?: string;
    readonly validUntil?: string;
}
export interface ModelPromotionDiscount {
    /** 折扣系数，`0.5` 表示五折；保留活动语义，也可作为兜底计算依据 */
    readonly factor?: number;
    /** 显式折后展示值，例如 `0.53x`；优先于从 `credits` + `factor` 兜底计算 */
    readonly discountedCredits?: string;
    readonly displayMode?: 'strikethrough' | 'replace';
}
export interface ModelPromotionAction {
    readonly type: 'selectModel';
    readonly labelZh?: string;
    readonly labelEn?: string;
}
export interface ModelPromotionHover {
    readonly textZh?: string;
    readonly textEn?: string;
    readonly action?: ModelPromotionAction;
}
export interface ModelPromotion {
    readonly id: string;
    readonly kind: ModelPromotionKind;
    readonly enabled?: boolean;
    readonly priority?: number;
    readonly modelIds: readonly string[];
    readonly badge?: ModelPromotionBadge;
    readonly schedule?: ModelPromotionSchedule;
    readonly discount?: ModelPromotionDiscount;
    readonly hover?: ModelPromotionHover;
    readonly trackKey?: string;
}
/**
 * 一级菜单模型分组配置（Issue #57623，中国移动分组等 partner 场景）。
 *
 * 后端 `/v3/config` 顶层 `modelGroups[]` 声明需要作为一级菜单入口的分组；
 * 前端按 `modelIds` 反查 `models` 组装二级面板，不再按 id 前缀（如 `cmcc:`）
 * 隐式筛选。未下发 / 空数组 → 前端行为等同"无分组"，向前兼容。
 *
 * ⚠️ 此类型与 `packages/workbuddy-server/src/config/contract.ts` 的
 * `ProductModelGroup`、以及 `packages/agent-ui/src/adapters/types.ts` 的
 * `RemoteModelGroup` 互为镜像，字段必须保持一致（同款处理见 `ModelPromotion`）。
 */
export interface ModelGroup {
    readonly id: string;
    readonly label: string;
    readonly menuIconUrl?: string;
    readonly menuIconAlt?: string;
    readonly modelIds: readonly string[];
    readonly trailingActions?: readonly string[];
    readonly order?: number;
}
/**
 * 用户会员类型（Issue #87302），供 {@link ModelTier.requiredUserType} 引用。
 *
 * ⚠️ 这是 `@genie/agent-provider.UserType` 的镜像，字段必须保持一致。
 * 不在此处直接 import `@genie/agent-provider`（product 是上层，会引入反向依赖），
 * 与 {@link ModelPromotion} 同款处理。
 */
export type UserType = 'free' | 'standard' | 'youth' | 'advanced' | 'flagship';
/** 模型会员权益档位级别（Issue #87302）：flagship > advanced > standard > trial。 */
export type ModelTierLevel = 'flagship' | 'advanced' | 'standard' | 'trial';
/** 档位徽章（Issue #87302）；shape 与 agent-provider.ModelTierBadge 镜像。 */
export interface ModelTierBadge {
    readonly label: string;
    readonly shortLabel?: string;
    readonly labelEn?: string;
    readonly shortLabelEn?: string;
    /** 文字色；缺省 #C0701F */
    readonly color?: string;
}
/** 档位 hover 底部说明 + 升级 CTA（Issue #87302）。 */
export interface ModelTierHover {
    readonly textZh?: string;
    readonly textEn?: string;
    readonly action?: {
        readonly type: 'upgrade';
        readonly labelZh?: string;
        readonly labelEn?: string;
    };
}
/**
 * 模型会员权益档位展示配置（Issue #87302）。
 *
 * 由 product config 顶层 `modelTiers` 下发，按 `modelIds` 命中模型后附加到模型元数据的
 * `tier` 上（多档位命中同一模型时按 `priority` 选主）。与 {@link ModelPromotion}（按时间
 * 窗口生效的运营活动）语义不同：tier 表示「按会员等级的长期权益档位」。
 *
 * ⚠️ 此类型与 `@genie/agent-provider.ModelTier`、以及
 * `packages/workbuddy-server/src/config/contract.ts` 引用的 canonical 定义互为镜像，
 * 字段必须保持一致（同款处理见 {@link ModelPromotion}）。任一处改动需同步其余各处。
 */
export interface ModelTier {
    readonly id: string;
    readonly tier: ModelTierLevel;
    /**
     * 准入语义；缺省仅展示，不限制使用。
     * - `paywall`：用户档位不足时置灰，点击模型或 hover 中的升级入口进入付费链路。
     * - `exclusive`：已弃用。5.8.4 等旧客户端会按它置灰，且付费后无法及时解除，配置中不要再使用；
     *   当前客户端按未知值处理。
     * 未知值一律不拦截：旧客户端收到 `paywall` 不会置灰，由服务端按账号类型拦截。
     */
    readonly accessMode?: 'priority' | 'paywall';
    readonly enabled?: boolean;
    readonly priority?: number;
    readonly modelIds: readonly string[];
    readonly badge?: ModelTierBadge;
    readonly hover?: ModelTierHover;
    readonly requiredUserType?: UserType;
    readonly trackKey?: string;
}
/**
 * 模型级插件叠加配置。
 *
 * 模型被当前 session 选中时，`plugins` 只覆盖这个 session 的插件启停和非敏感参数，
 * 不写入用户的 `enabledPlugins` 或 `pluginConfigs`。企业策略、安装状态和插件
 * userConfig 校验仍由插件系统负责。
 */
export interface ModelPluginOverlay {
    /** 完整 plugin ID（name@marketplace）→ 本模型下的插件状态。 */
    readonly plugins?: Readonly<Record<string, ModelPluginOverlayEntry>>;
}
export type ModelPluginOptionValue = string | number | boolean | readonly string[];
export interface ModelPluginOverlayEntry {
    /** true 为本 session 启用，false 为本 session 关闭。 */
    readonly enabled: boolean;
    /** 只用于启用的插件；按插件 manifest 的非敏感 userConfig 校验。 */
    readonly config?: Readonly<Record<string, ModelPluginOptionValue>>;
}
/**
 * 语言模型的定义接口，描述模型的基本属性和能力。
 */
export interface LanguageModel {
    /** 模型唯一标识符，例如"gpt-3.5-turbo" */
    readonly id: string;
    /** 可选，真实模型 ID（用于运行时调用）。缺失时回退到 id */
    readonly modelId?: string;
    /** 可选，模型名称，例如"GPT-3.5 Turbo" */
    readonly name?: string;
    /** 可选，模型供应商，例如"OpenAI" */
    readonly vendor?: string;
    /** 可选，模型版本，例如"2024-06-01" */
    readonly version?: string;
    /** 可选，模型家族，例如"gpt" */
    readonly family?: string;
    /** 可选，最大输入 token 数，例如 4096 */
    readonly maxInputTokens?: number;
    /** 可选，最大输出 token 数，例如 1024 */
    readonly maxOutputTokens?: number;
    /** 描述 */
    readonly description?: string;
    /** 英文描述 */
    readonly descriptionEn?: string;
    /** 中文描述 */
    readonly descriptionZh?: string;
    /**
     * 企业描述（中文），仅内置模型，由企业管理员配置（Issue #199384）。
     * 独立于自带的 descriptionZh，客户端在自带描述之后单独成段展示。
     */
    readonly enterpriseDescriptionZh?: string;
    /** 企业描述（英文），同上；英文环境未配置时回退 enterpriseDescriptionZh */
    readonly enterpriseDescriptionEn?: string;
    /** 是否可配置 */
    readonly configurable?: boolean;
    /** 已经配置 */
    readonly configured?: boolean;
    /** 接口地址（全路径） */
    readonly url?: string;
    /** 模型 apiKey，自定义模型需要 */
    readonly apiKey?: string;
    /** 是否支持 extra 上下文 */
    readonly supportsExtra?: boolean;
    /** 是否支持工具调用 */
    readonly supportsToolCall?: boolean;
    /** 工具模式默认值，值域与 codex ModelInfo.tool_mode 一致；部分外部宿主也将其作为能力声明。 */
    readonly toolMode?: 'direct' | 'code_mode' | 'code_mode_only';
    /** 模型选中时只作用于当前 session 的插件启停与参数覆盖。 */
    readonly modelPluginOverlay?: ModelPluginOverlay;
    /** 是否支持图片 */
    readonly supportsImages?: boolean;
    /**
     * 图片输入模式。显式配置时优先于内置的非多模态名单和 supportsImages：
     * - direct：图片直接进主模型上下文；
     * - relay：由 ViewImage 调用识图模型转述；
     * - omit：不接收图片。
     *
     * 远端模型条目可用此字段让新模型免发版接入图片能力。
     */
    readonly imageInputMode?: ModelImageInputMode;
    /** 是否支持推理 */
    readonly supportsReasoning?: boolean;
    /** 是否使用自定义协议（跳过 /chat/completions 自动补全） */
    readonly useCustomProtocol?: boolean;
    /**
     * pi `api` of this endpoint (`openai-completions`, `openai-responses`, …).
     * Only this explicit value selects the request transport: an OpenAI Responses
     * api sends `{url}/responses`; unset or anything else stays on chat completions.
     * The catalog-derived api never switches transports.
     */
    readonly api?: string;
    /** 是否只支持推理模型 */
    readonly onlyReasoning?: boolean;
    /** 开始上下文处理的 token 阈值 */
    readonly maxAllowedSize?: number;
    /** tags */
    readonly tags?: string[];
    /**
     * 模型标签：带命名空间的分类元数据，每项形如 `<namespace>:<value>`；
     * 支持多方共用，靠命名空间隔离：新增用途请启用自己的命名空间，消费方只读取自己命名空间下的项；
     * 已使用的命名空间：
     * - `enterprise`：企业版模型分类。`enterprise:aicc` 标记 AICC 机密计算模型；`enterprise:selfhost` 标记自部署模型;
     *   `enterprise:internal` / `enterprise:external` 声明模型「内部 / 外部」属性（#208416），
     *   远端已声明时优先于 `config.EnterpriseInternalLabelRule` 规则。
     */
    readonly labels?: string[];
    /** 是否关闭多模态能力 */
    readonly disabledMultimodal?: boolean;
    /** 模型消耗的积分信息 */
    readonly credits?: string;
    /** 推理配置 */
    readonly reasoning?: ModelReasoning;
    /** 上下文窗口预算配置（Issue #57413）；maxInputTokens 仍表示物理上限。 */
    readonly contextWindow?: ModelContextWindow;
    /** 视频生成能力（VideoGen 使用），由远端按模型下发。 */
    readonly videoGeneration?: ModelVideoGeneration;
    /**
     * effort 级别到上游字面量的映射表。来自模型目录，
     * 由请求层在拼装 reasoning_effort 时按需翻译。
     */
    readonly thinkingLevelMap?: ThinkingLevelMap;
    /**
     * 目录 provider id（pi 口径，如 `moonshotai` / `moonshotai-cn` / `openrouter`，
     * 或本地 overlay 定义的 `venus`）。自定义模型可显式指定以钉死同名模型在多个
     * provider 下的解析结果；缺省按 `url` 的 host 反查目录与 overlay。
     */
    readonly provider?: string;
    /**
     * 请求兼容覆写（pi `compat` 口径：maxTokensField / thinkingFormat /
     * supportsReasoningEffort / supportsTemperature …）。优先级高于目录条目与
     * 本地 overlay，用于目录不认识的第三方端点。
     */
    readonly compat?: ModelCatalogCompat;
    /** 最多支持的图片数量 */
    readonly maxImageCount?: number;
    /** 是否是默认模型 */
    readonly isDefault?: boolean;
    /** 温度 */
    readonly temperature?: number;
    /** icon */
    readonly iconUrl?: string;
    /** 模型类型：enterprise 表示企业版模型，built-in 表示内置模型 */
    readonly modelType?: 'enterprise' | 'built-in';
    /** 模型可信安全级别 */
    readonly trustLevel?: ModelTrustLevel;
    /** 是否禁用该模型（用于安全限制等场景） */
    readonly disabled?: boolean;
    /** 禁用原因说明（例如："当前项目为敏感项目，建议使用内部模型"） */
    readonly disabledReason?: string;
    /** 禁用模型交互 */
    readonly disabledAction?: {
        type: 'link' | 'applyGroup';
        text?: string;
        link?: string;
    };
    /** 模型别名列表，用于支持通过原始 ID 查找加了前缀的模型 */
    readonly aliases?: string[];
    /**
     * 关联模型配置
     * 定义当前模型在不同场景下应使用的关联模型
     * 未配置的场景会回退到 ProductConfiguration.defaultRelatedModels
     */
    readonly relatedModels?: ModelRelatedModels;
    /**
     * 模型内联运营活动（Issue #57623），优先级高于顶层 `modelPromotions`。
     * 一般运营活动走顶层 `modelPromotions` 配置，此字段仅供模型定义天然自带活动时使用。
     */
    readonly promotions?: readonly ModelPromotion[];
}
export declare enum ModelTrustLevel {
    /** 未经验证，存在潜在风险 */
    UNVERIFIED = "unverified",
    /** 用户配置 */
    CUSTOM = "custom",
    /** 认证安全 */
    CERTIFIED = "certified"
}
export declare const MODEL_ID_AUTO = "auto";
export declare const MODEL_TAG_CUSTOM = "custom";
export declare const MODEL_TAG_LITE = "lite";
export declare const CUSTOM_MODEL_ID_PREFIX = "custom:";
/**
 * 自定义本地模型 id 前缀。
 * CustomModelsProductProvider 在输出模型列表时给每个自定义模型 id 加上此前缀，
 * 使其在 SmartMerge 的按 id 合并中与同名内置模型区分开，避免 tags 等字段被覆盖。
 * ModelProvider 在实际发送请求前移除此前缀，还原原始 model id。
 */
export declare const CUSTOM_LOCAL_MODEL_PREFIX = "custom-local:";
/**
 * 移除自定义本地模型 id 前缀，还原原始 model id。
 */
export declare function stripCustomLocalModelPrefix(modelId: string): string;
/**
 * 用于在合并阶段标记"替换语义"的 Symbol 键。
 * 当自定义模型配置了 `url` 时，CustomModelsProductProvider 会为其打上此标记。
 * SmartMergeProductMergeStrategy 在 mergeArray 里检测到该标记后，会跳过对同 id 的
 * 后续 target（云端/内置）条目的合并，完整保留用户自定义配置。
 *
 * 使用 Symbol 而非普通字段的原因：
 * - JSON.stringify 天然忽略 Symbol 属性，不会泄漏到序列化输出
 * - Object.keys 不遍历 Symbol，doMerge 的 for-key 循环不会触及它
 * - 标记仅在内存合并阶段有效，不需要手动清理
 * @internal
 */
export declare const OVERRIDE_MODE: unique symbol;
/**
 * 模型变体场景类型
 */
export type ModelVariantType = 'lite' | 'builtin-lite' | 'reasoning' | 'vision' | 'longContext' | 'subagent';
/**
 * 所有模型变体场景类型的集合，用于判断字符串是否为场景类型
 */
export declare const MODEL_VARIANT_TYPES: ReadonlySet<string>;
/**
 * 判断给定字符串是否为模型变体场景类型
 */
export declare function isModelVariantType(value: string): value is ModelVariantType;
/**
 * 模型关联配置
 * 定义当前模型在不同场景下应使用的关联模型
 */
export type ModelRelatedModels = Partial<Record<ModelVariantType, string>>;
