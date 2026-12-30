import { ActivitiesConfiguration } from './activities.js';
import { Agent } from './agent.js';
import { AgentTool } from './agent-tools.js';
import { RemoteAiAssetSecurity } from './ai-asset-security.js';
import { AuthenticationConfiguration } from './authentication.js';
import { RemoteCloudShare } from './cloud-share.js';
import { CodebaseConfiguration } from './codebase.js';
import { Command } from './command.js';
import { CommitMessageConfiguration } from './commit-message.js';
import { CompletionConfiguration } from './completion.js';
import { RemoteConfiguration } from './config.js';
import { EnhancePromptConfiguration } from './enhance-prompt.js';
import { RemoteExtensionDistribution } from './extension-distribution.js';
import { FeatureToggle, ProductFeature } from './features.js';
import { FeedbackSurveyConfiguration } from './feedback-survey.js';
import { GalileoConfig } from './galileo.js';
import { Instruction } from './instruction.js';
import { IntegrationOverridesConfiguration } from './integrations.js';
import { KnowledgeBaseConfiguration } from './knowledge-base.js';
import { LanguageModel, ModelGroup, ModelPromotion, ModelRelatedModels, ModelTier } from './language-model.js';
import { LinkConfiguration } from './links.js';
import { LogConfiguration } from './log.js';
import { LSPExtensionConfig } from './lsp.js';
import { MarketplaceConfig } from './marketplace.js';
import { RemoteOtelMonitoring } from './otel-monitoring.js';
import { PromptTemplate } from './prompt-template.js';
import { RemoteAgent } from './remote-agent.js';
import { Replacement } from './replacement.js';
import { RemoteClientSecurity } from './security-center.js';
import { RemoteSecurityAuditLogConfig } from './security-log-report.js';
import { Skill } from './skill.js';
import { TelemetryConfiguration } from './telemetry.js';
import { TokenUsageThresholds } from './token-usage-thresholds.js';
import { UpdatesConfiguration } from './updates.js';
import { RemoteWatermark } from './watermark.js';
/**
 * 输出样式配置
 */
interface OutputStyle {
    name: string;
    description: string;
    instructions?: string;
    keepCodingInstructions?: boolean;
}
export interface SkillApprovalRule {
    id: string;
    target: {
        type: 'bundledSkill';
        resourceName: string;
    };
    /**
     * 适用模型过滤。缺省表示规则对所有模型生效。
     */
    conditions?: {
        modelIds?: string[];
        modelIdPrefixes?: string[];
    };
    mandatory: boolean;
    presentation: {
        category: string;
        kind: string;
    };
    /**
     * 授权粒度：声明后弹窗只提供该粒度（once=仅单次确认；session=仅本会话始终允许）。
     * 缺省时两种粒度都提供给用户选择。
     */
    authorization?: {
        scope: 'once' | 'session';
    };
    failureMode: 'requireApproval' | 'skipApproval';
}
export declare enum Platform {
    VSCode = "vscode",
    Jetbrains = "jetbrains"
}
export interface ProductConfiguration {
    /** Enterprise OTEL state only; effective credentials never enter product snapshots. */
    otelMonitoring?: RemoteOtelMonitoring;
    /**
     * 合并策略
     */
    mergeStrategy?: MergeStrategy;
    /**
     * 产品名
     */
    productName?: string;
    /**
     * 产品英文名（保证是 ASCII，用于 User-Agent、安装目录等场景）
     */
    applicationName?: string;
    /**
     * 产品英文显示名（按企业/租户区分的品牌英文名，如 "China Resources Office"）。
     *
     * 由 admin 后台「产品信息 → 产品英文名」配置（后端校验 `^[a-zA-Z0-9 ]{5,50}$`，
     * 保证 ASCII），打包期由 apply-brand-patch.js 从 titles.title 派生写入 product.json。
     * 与 `applicationName`（小写无空格的标识符，如 "chinaresourcesoffice"）同源但保留
     * 原始大小写与空格，更适合作为 User-Agent 中按企业区分的产品名展示。
     */
    productNameEn?: string;
    /**
     * 本构建信任的浏览器扩展身份（定制版打包期写入，SaaS 包不带此字段）。
     *
     * 专享版必须与 SaaS 版用不同的 Extension ID 与 Native Messaging host name：
     * Chromium 按 ID 索引 profile 内已安装扩展，两个包同 ID 无法共存；host name
     * 是按用户注册的路径，同名会互相覆盖注册清单。
     *
     * 由 apply-brand-patch.js 以 ENTERPRISE_ID 为种子派生并写入，与浏览器扩展
     * 打包任务用同一份实现（packages/browser-runtime/src/brand-identity.cjs），
     * 保证两条互不可见的流水线算出的身份逐字一致。缺失即回落为信任 SaaS 扩展。
     */
    browserExtension?: {
        /** 32 位 a-p 的 Chromium Extension ID。 */
        extensionId?: string;
        /** 扩展与客户端约定的 Native Messaging host name。 */
        nativeHostName?: string;
        /** 扩展包 manifest.json 里 key 的同值留档，仅用于排查比对。 */
        publicKey?: string;
    };
    /**
     * 产品版本号
     */
    productVersion?: string;
    /**
     * product 配置文件环境变量名
     */
    productConfigPathEnv?: string;
    /**
     * product 配置内容环境变量名
     */
    productConfigEnv?: string | string[];
    /**
     * 网络环境
     */
    networkEnvironment?: 'external' | 'internal' | 'iOA' | 'selfhosted' | 'cloudhosted';
    /**
     * 导入其他产品配置文件
     */
    include?: string[];
    /**
     * 插件平台
     */
    platform?: string;
    /**
     * 插件平台版本
     */
    platformVersion?: string;
    /**
     * 下载渠道（如：official, partner, custom 等）
     */
    downloadChannel?: string;
    /**
     * 本产品配置所属企业 ID。
     * SaaS 后端按 token 判定后由 /v3/config 下发（CloudProductProvider），
     * 或由客户端从企业 endpoint 域名前缀解析（ClientInternetEnviromentProductProvider）。
     * 供 ModelsProductProvider 在 session 未携带 enterpriseId 时兜底拉取企业模型列表。
     */
    enterpriseId?: string;
    /**
     * 全局后端端点
     */
    endpoint?: string;
    /**
     * miora-media（多模态生成服务）地址：完整 URL，或相对 endpoint 的路径；缺省为 `{endpoint}/miora/v1`。
     * 环境变量 CODEBUDDY_MIORA_MEDIA_ENDPOINT 优先。
     */
    mioraMediaEndpoint?: string;
    /**
     * 浏览器打开地址
     */
    websiteHomeUrl?: string;
    /**
     * 预发后端端点
     */
    stagingEndpoint?: string;
    /**
     * 官方 endpoint
     */
    officialEndpoints?: string[];
    /**
     * 版本更新配置
     */
    updates?: UpdatesConfiguration;
    /**
     * 认证配置
     */
    authentication?: AuthenticationConfiguration;
    /**
     * 远端配置
     */
    config?: RemoteConfiguration;
    /**
     * 企业客户端安全策略（安全中心强制锁定），/v3/config 顶层下发，与 config/productFeatures/models 同级。
     * 见 security-center.ts 的 RemoteClientSecurity / translateRemoteSecurityCenter。
     */
    clientSecurity?: RemoteClientSecurity;
    /**
     * 形态默认：不同发行形态（国内 / 海外 / 企业 / 私有化）对已声明偏好的默认值，例如海外版 `{ "language": "en-US" }`。
     * 叠加在声明默认值之上、用户值之下（`wb.config.inspect` 的 `editionValue`）。只有宿主产品配置能下发。
     */
    preferenceDefaults?: Record<string, boolean | string | number>;
    /**
     * 企业「AI资产安全」策略（issue #119590），/v3/config 顶层下发，与 config/productFeatures 同级。
     *
     * ⚠️ 刻意**不**放进 `clientSecurity.config`：那里的分区 key 一出现就会让
     * `translateRemoteSecurityCenter` 把 `managed` 判为 true，进而经分区盲的
     * `assertNotManaged` 把整个安全中心（沙箱/网络/命令/文件/工具管控/敏感保护/
     * 实验功能）锁成只读——只想禁高风险技能的企业会被连带锁死。
     * 见 ai-asset-security.ts 的 RemoteAiAssetSecurity / resolveForbidHighRiskSkillInstall。
     */
    aiAssetSecurity?: RemoteAiAssetSecurity;
    /**
     * 企业「云端与分享」策略（issue #161978），/v3/config 顶层下发，与 config/productFeatures 同级。
     * 只对企业账号且服务端判定成功时下发；缺失一律视为全部开启。
     * 见 cloud-share.ts 的 RemoteCloudShare / resolveCloudSharePolicy。
     */
    cloudShare?: RemoteCloudShare;
    /**
     * 企业「水印管控」策略（issue #194485），/v3/config 顶层下发，与 config/productFeatures 同级。
     * 只对企业账号且服务端判定成功时下发；缺失一律视为不展示水印。
     * 见 watermark.ts 的 RemoteWatermark / resolveWatermarkPolicy。
     */
    watermark?: RemoteWatermark;
    /**
     * 企业安全审计日志上报配置（issue #148080）。
     */
    securityAuditLog?: RemoteSecurityAuditLogConfig;
    /**
     * 内置 Extension 远程分发门禁（issue #125146），/v3/config 顶层下发，与
     * config/productFeatures 同级。通用机制：不为任何单个 Extension 设计，按 id
     * 控制是否允许下载/保留。
     *
     * 见 extension-distribution.ts 的 RemoteExtensionDistribution /
     * resolveExtensionDistributionGate。
     */
    extensionDistribution?: RemoteExtensionDistribution;
    /**
     * 企业「智能体操控」管控标记（issue #134145），/v3/config 顶层下发，与 clientSecurity / aiAssetSecurity 同级。
     * 只对企业账号且服务端判定成功时下发；个人账号、服务端判定失败、老版本服务端均缺失。
     * 某项严格为 false 表示企业未对当前成员开放该能力：daemon 关闭对应原生运行时插件并拒绝安装 / 启用。
     * 入口显示仍只看 productFeatures.ComputerUse / BrowserUse。
     */
    agentControl?: {
        computerUse?: boolean;
        browserUse?: boolean;
    };
    /**
     * TAB 实验配置拉取开关。
     *
     * 该配置由前置 product 配置下发，WorkBuddy Desktop 在 /v3/config 处理完成后读取，
     * 用于决定是否调用实验配置接口以及是否启动轮询。
     */
    productFeatureExperiment?: {
        /** 是否开启实验配置拉取能力。缺省或 false 时关闭，并清空内存实验配置。 */
        enabled?: boolean;
        /** 是否开启定时轮询。缺省或 false 时只拉取一次。 */
        pollingEnabled?: boolean;
        /** 轮询间隔，单位毫秒。缺省为 15 分钟。 */
        pollingIntervalMs?: number;
    };
    /**
     * 集成入口配置（分组、按钮、图标等远端可控）
     */
    integrations?: IntegrationOverridesConfiguration;
    /**
     * lsp各vscode插件配置
     */
    lspExtensions?: Record<string, LSPExtensionConfig>;
    /**
     * 产品特性开关
     */
    productFeatures?: Partial<Record<ProductFeature, boolean>>;
    /**
     * 产品特性对应的结构化配置（灰度参数、限流、门槛值等）。
     *
     * 与 `productFeatures` 一一对应但语义不同：`productFeatures[X]` 决定 X 是否开启，
     * `productFeaturesConfig[X]` 只描述 X 的运行参数。远端未下发时保持 undefined，
     * 客户端通过 `AbTestService.feature(name, defaults?)` 统一读取，可选提供本地兜底。
     *
     * 合并策略与 `productFeatures` 一致：Merge 时按单个 key 整体替换（不做深合并），
     * 不同 feature 的config 结构由消费方在自己的模块内声明具体 TypeScript 类型。
     */
    productFeaturesConfig?: Partial<Record<ProductFeature, unknown>>;
    /**
     * 禁用的内置 skill 目录名清单。
     * 例：`["buddy-multimodal-generation"]` 会过滤掉
     * `apps/workbuddy-desktop/resources/plugins/workbuddy-builtin/skills/buddy-multimodal-generation/SKILL.md`
     * 加载出来的 skill。
     * 仅影响 source=bundled 的内置 skill；用户/项目目录下的 skill 不受影响。
     */
    disabledBuiltinSkills?: string[];
    /**
     * 关闭的内置子代理名单（按 agent name 匹配）。
     * 列出的内置子代理不进入 Agent 工具目录，按名派发和多任务派工都会被拒绝；
     * 同名的自定义/插件 agent 不受影响。与环境变量 CODEBUDDY_DISABLE_BUILTIN_SUBAGENTS 的整批关闭取并集。
     */
    disabledBuiltinSubagents?: string[];
    /**
     * 内置 Skill 的统一审批规则。产品通过规则的存在与否决定是否启用对应审批。
     */
    skillApprovalRules?: SkillApprovalRule[];
    /**
     * 功能开关配置
     */
    featureToggles?: Partial<Record<FeatureToggle, boolean>>;
    /**
     * 全局prompt
     */
    globalPrompts?: {
        role: string;
        content: string;
    }[];
    /**
     * 知识库服务配置
     */
    knowledgeBases?: KnowledgeBaseConfiguration[];
    /**
     * 提交信息配置
     */
    commitMessage?: CommitMessageConfiguration;
    /**
     * 提示词增强配置
     */
    enhancePrompt?: EnhancePromptConfiguration;
    /**
     * 活动通知配置
     */
    activities?: ActivitiesConfiguration;
    /**
     * 外链配置
     */
    links?: LinkConfiguration;
    /**
     * 个人中心下可见的菜单项
     */
    visibleProfileMenuItems?: string[];
    /**
     * 遥测配置
     * 包括 事件上报 tracing logger
     * */
    telemetry?: TelemetryConfiguration;
    /**
     * 模型白名单：命中时开启 tool-call 场景下的 assistant 占位文本补齐
     */
    fillToolCallContentModelWhitelist?: string[];
    /**
     * 用户反馈调查配置
     *
     * 用于控制反馈调查问卷的显示时机、频率和行为。
     */
    feedbackSurvey?: FeedbackSurveyConfiguration;
    /**
     * agent 定义列表，用于描述 agent 的基本属性、能力和上下文需求。
     */
    agents?: Agent[];
    /**
     * 远端 agent 列表
     */
    remoteAgents?: RemoteAgent[];
    /**
     * 语言模型配置列表，agent 中引用。
     */
    models?: LanguageModel[];
    /** 新版 VideoGen 默认使用的模型 ID；缺失或无效时回退到 tag 选择。 */
    defaultVideoModel?: string;
    /**
     * 可用模型列表，用于控制模型下拉列表显示的模型ID
     */
    availableModels?: string[];
    /**
     * 模型运营活动展示配置（Issue #57623）。
     * 顶层配置，按 `modelIds` 命中模型；运营改活动无需下发整份 `models`，降低远端配置风险。
     */
    modelPromotions?: ModelPromotion[];
    /**
     * 一级菜单模型分组配置（Issue #57623）。中国移动等 partner 场景下后端在
     * `/v3/config` 顶层下发；前端按 `group.modelIds` 组装二级面板，不再按 id 前缀隐式筛选。
     */
    modelGroups?: ModelGroup[];
    /**
     * 模型会员权益档位展示配置（Issue #87302）。顶层下发，按 `modelIds` 命中模型后附加
     * 徽章 / hover 档位标签。白名单式返回（daemon config RPC）必须显式透传该字段，
     * 否则 renderer 侧读不到、档位徽章不展示（回归见 Issue #126934）。
     */
    modelTiers?: ModelTier[];
    /**
     * 深链通用 toast 的预置文案（Issue #151991）。`/v3/config` 顶层下发，按 id 覆盖 / 追加 /
     * 停用 renderer 内置的兜底预置；深链只能用 `toastId` 引用这里的条目，不接受自由文本。
     * 结构由 renderer（agent-ui `deeplink-toast-presets`）逐条校验，这里保持 `unknown`。
     */
    deeplinkToastPresets?: unknown;
    /**
     * 默认关联模型配置
     * 当模型自身没有配置 relatedModels 时，使用此默认配置作为兜底
     */
    defaultRelatedModels?: ModelRelatedModels;
    /**
     * 语言模型水位配置
     */
    tokenUsageThresholds?: TokenUsageThresholds;
    /**
     * 请求最大步数限制
     */
    requestMaxStepLimit?: number;
    /**
     * 提示词模板列表，agent 中引用。
     */
    prompts?: PromptTemplate[];
    internal?: boolean;
    /**
     * 是否为海外版打包。
     *
     * 由 `build/patches/workbuddy-ai/product.json` 等海外品牌补丁显式置 `true`。
     * 用于在端共用的代码（telemetry / agent-cli / agent-ui 等）按版本启用海外
     * 专属能力（例如海外版客户端埋点上报公网 IP），避免依赖
     * `process.env.WORKBUDDY_CONFIG_DIR` 这种仅在 Desktop 主进程才生效的环境变量。
     */
    isOversea?: boolean;
    /**
     * SMH（腾讯云 Smart Media Hub）服务域名。
     *
     * 三套实例：
     * - 国内：           https://smh26tqjmz2qlj4i.api.tencentsmh.cn
     * - 海外 staging：   https://smh2k7vpgat96vqi.ap-singapore.api.tencentsmh.com
     * - 海外 prod：      https://smh38ewydmp37j7v.ap-singapore.api.tencentsmh.com
     *
     * 由 product.json 的对应品牌补丁显式声明。share / expert-install 等直连 SMH 的接口
     * 通过 productManager.getCurrentConfiguration()?.smhHost 读取；未定义时 daemon 侧回退到
     * 国内默认值，web 侧（agent-ui/utils/get-smh-host）按 hostname 解析。
     */
    smhHost?: string;
    /**
     * 专享版私有化域名下发（Issue #65281）。详见 {@link PrivateHostConfiguration}。
     *
     * 仅「专享版私有化」形态会由 `/v3/config` 下发本字段；其他版本（SaaS / 旗舰版 /
     * 海外版）不下发，字段为 `undefined`。随远端 overlay 自动 merge 到顶层，主进程通过
     * `productManager.getCurrentConfiguration()?.privateHost` 读取，renderer 通过
     * `adapter.getProductConfiguration()?.privateHost` 读取。
     */
    privateHost?: PrivateHostConfiguration;
    /**
     * 插件打包时的补丁配置，用于替换产品配置、国际化配置、图片等的文件或者内容
     */
    replacements?: Replacement[];
    /** codebase 相关配置 */
    codebase?: CodebaseConfiguration;
    /** agent tools 相关配置 */
    tools?: AgentTool[];
    /** 变量配置 */
    variables?: ChatVariable[];
    /** 命令配置 */
    commands?: Command[];
    /** 日志相关配置 */
    log?: LogConfiguration;
    /**
     * 代码补全功能配置
     */
    completion?: CompletionConfiguration;
    /** 产品服务部署类型 */
    deploymentType?: DeploymentType;
    /** 指令规则配置 */
    instructions?: Instruction[];
    /** skill 定义列表，用于扩展 agent 的专业能力 */
    skills?: Skill[];
    /**
     * 用户级 skill 扫描目录名称列表（相对于 home 目录），按优先级从高到低排列。
     * 同名 skill 以高优先级目录为准。
     * 例如 ['.workbuddy', '.codebuddy', '.openclaw']
     * 未配置时使用产品默认目录。
     */
    skillScanDirs?: string[];
    /** 输出样式配置 */
    outputStyles?: OutputStyle[];
    /** 构建的 Commit ID */
    commit?: string;
    /** 构建时间 */
    date?: string;
    /** 实验流量标识，存储实验配置的 JSON 对象 */
    expKeys?: Record<string, string | number | boolean | object>;
    /** 内置 subagent */
    builtInSubagents?: SubagentInfo[];
    /** 所有内置 agent 的名称  */
    builtInAgentsName?: string[];
    /** 内置插件市场配置 */
    builtInMarketplaces?: MarketplaceConfig;
    /** 第三方插件市场默认启用自动更新，可被 CODEBUDDY_AUTO_UPDATE_THIRD_PARTY_MARKETPLACES 环境变量覆盖 */
    autoUpdateThirdPartyMarketplaces?: boolean;
    /**
     * 市场版本号检查间隔时间（毫秒）
     * 用于控制内置市场版本号检查的频率，避免频繁的网络请求
     * 默认值: 60000 (1分钟)
     */
    marketplaceVersionCheckIntervalMs?: number;
    /** 内置插件配置，用于初始化时自动安装 */
    builtInMarketPlugins?: BuiltInPluginConfig[];
    /**
     * 专享版/私有化插件变体映射（占位符渲染方案）。
     *
     * key 为 marketplace 内 plugin name，value 为同 marketplace 下变体目录名（与原插件
     * source 目录同级）。消费方两处：
     *
     * 1. **构建期**（全部形态）：`apps/workbuddy-desktop` 的
     *    `syncBundledRuntimeAssets()`（`scripts/exclusive-plugin-build-render.mjs`）在
     *    拷贝 resources → dist 之后用变体内容覆盖原插件目录并删除变体目录；Cloud-Hosted
     *    同时渲染 `${TENCENT_DOCS_DOMAIN}` 占位符为
     *    `privateHost.docHost ?? endpoint -docs 派生`（域名不可得时构建失败，不回填
     *    默认域），**Self-Hosted 只换源、保留占位符**（deferred，docHost 由运行时下发）。
     * 2. **Self-Hosted 运行时**：daemon 的 `plugin/tencent-docs-runtime-render` 在
     *    `/v3/config` 下发 `privateHost.docHost` 后把包内原始源渲染进物化缓存（换域名
     *    无需重新出包）；注入值严格取 docHost，缺失时不渲染、不回退公网域。
     *
     * 仅专享版/私有化打包配置写入（`build/patches/workbuddy-custom/product.json`，
     * 私有化构建自动继承 base）；旗舰版/C 端不写 → 字段 undefined → 构建期与运行期
     * 均零触发（fail-safe，0 污染）。
     */
    exclusivePluginVariants?: Record<string, string>;
    /**
     * 内置插件合并配置（通过 Unleash 远程下发）
     * 与 product.json 和 /v3/config 的 builtInMarketPlugins 结果合并
     * 在 builtInMarketPlugins 的字段基础上，增加权限控制字段
     */
    builtInMarketPluginsMerge?: BuiltInMarketPluginMerge[];
    /**
     * 企业套件强制下发策略（由 daemon 的 skill-suite-market sync 调度器在发布执行产品时注入）。
     * 只含当前账号+企业完整可信 sync 中的 mandatory 项；与 builtInMarketPluginsMerge 合并时权限取严。
     * 独立字段：从这里消失只表示释放锁定，不会被 configured-plugin-inventory 当作撤回卸载；
     * 真正的撤回卸载由调度器按分区对账后显式执行。
     */
    skillSuiteManagedPlugins?: BuiltInMarketPluginMerge[];
    /** 内置技能市场配置，用于初始化时自动安装 */
    builtInSkillMarketplaces?: BuiltInSkillConfig[];
    /** 内置 Connector 市场配置 */
    builtInConnectorMarketplaces?: MarketplaceConfig;
    /**
     * 原生运行时（Browser Use / Computer Use 插件市场）的下发地址。
     * `baseUrl` 是 `version.json` 所在目录；缺省按海外 / 国内选公网 CDN。
     */
    nativeRuntime?: {
        baseUrl?: string;
        /** 缺省为 true：后台安装可用的 Browser Use / Computer Use 插件；已安装插件仍自动更新。 */
        autoInstall?: boolean;
        /** 缺省为 false：会话只能启用已安装插件，不触发安装、不等待后台安装。 */
        sessionInstallEnabled?: boolean;
    };
    /**
     * ima 文件查看器离线包的签名指针地址，按 ima 主机（`ima.qq.com` / `ima-test.qq.com` /
     * `ima-preview.qq.com`）分别配置。三套环境的壳分开构建，按主机绑定才不会把测试壳用到正式站。
     *
     * 字段缺失或列表为空表示关闭：文件浏览器仍打开 ima 的 https 查看器，不挂本地壳。
     * 这是 H5 查看器壳，不是 `externalPackages` 那种可执行文件。
     */
    imaFileViewer?: {
        channels?: Record<string, string[] | string>;
    };
    /**
     * 外置包（external package）的下发基址。
     *
     * 「外置包」= 不随安装包分发、由客户端运行时从 COS 下载的第三方可执行文件
     * （如 PDF 解析 CLI）。目的是把低频大件移出安装包。
     * ⚠️ 与 H5「离线包」（WebView 拦截 CDN 请求那套）无关，勿混。
     *
     * ## 为什么这里**只能**有基址
     *
     * 本字段的唯一职责是「去哪拿 + 要不要拿」：`baseUrl` 为空 = 关闭外置
     * （私有化部署访问不到我们的 COS，必须随包内置；也用作灰度开启与线上一键回退）。
     *
     * 版本与 sha256 刻意**不放这里**，放的是
     * `apps/workbuddy-desktop/vendor/external-packages.lock.json`（构建期烤进 bundle）。
     * 两个理由，都不是偏好问题：
     *
     * 1. **本字段会被远端整块替换。** `externalPackages` 不在
     *    `buildWorkbuddyResolvedProductConfiguration` 的 merge 白名单里，走顶层 spread。
     *    远端只为换源下发 `{ baseUrl }`，同层的版本与摘要就一起被擦掉 —— 且静默失效
     *    （摘要变 undefined → 下载跳过 → 用户永远撞「组件尚未就绪」，日志一切正常）。
     * 2. **摘要是信任锚点，必须来自 git 评审。** 若它能被远端下发，换到恶意源时连摘要
     *    一起改，校验就形同虚设。固化进 bundle 后，远端最多能换基址：换到内容不符的源
     *    只会校验失败（功能不可用），不会执行到错误的二进制。
     *
     * 代价是「改版本必须发版」。这正是想要的：版本随包固化后版本与客户端天然 1:1，
     * 不存在「远端给老客户端推了新二进制、而 SKILL.md 还是旧的」这类错配，也因此
     * 不需要 `minAppVersion` 之类的多版本共存机制。
     *
     * ⚠️ **不要在这里加嵌套 map**（如按包 id 分别配置）—— 同上第 1 条，远端只想动一个
     * 包时会把其余包的配置一起擦掉。每个包的启停走 `ProductFeature.ExternalPackage*`，
     * `productFeatures` 才是按 key 合并的。
     */
    externalPackages?: {
        /**
         * 归档所在目录，须以 `/` 结尾。空串或字段缺失表示关闭外置。
         *
         * 完整 URL = `<baseUrl><包 id>/<lock 里声明的 archive 文件名>`。
         */
        baseUrl?: string;
    };
    /**
     * 默认工作空间文件夹名称
     * 用于指定新建工作空间时的默认目录名，如 'WorkBuddy'、'workbuddy-custom' 等
     * 未配置时默认使用 'WorkBuddy'
     */
    defaultFolderName?: string;
    /**
     * 数据存储文件夹名称
     * 用于指定配置数据目录名，如 '.workbuddy'、'.workbuddy-custom' 等
     * 未配置时默认使用 '.workbuddy'
     */
    dataFolderName?: string;
    /**
     * Windows 托盘图标稳定身份 GUID（Shell_NotifyIcon NIF_GUID / guidItem）。
     *
     * 构建期由 apply-product-overrides.js 按 SKU 身份（productName /
     * applicationName / deploymentType / dataFolderName）做 UUIDv5 确定性派生写入
     * cli/product.json，跨 SKU 唯一、同 SKU 跨构建恒定、运营零配置。
     * 运行期仅 win32 + Windows 11（build ≥ 22000）+ 打包构建消费（见
     * apps/workbuddy-desktop/src/main/window/tray/tray-guid.ts）。
     *
     * 该 GUID 一经发布永不更换：Windows 会把它与发布者签名绑定记账，
     * 更换等于全量用户丢失一次托盘"常驻任务栏"偏好。
     */
    trayGuid?: string;
    galileo?: GalileoConfig;
}
/**
 * 专享版私有化部署下发的私有化域名（Issue #65281）。
 *
 * 「privateHost 是否存在」即是专享版私有化的天然开关——存在时各端用下发的私有域名
 * 替换写死/派生的公网域名，不存在时回退到现有逻辑，从而零影响其他版本。
 *
 * 所有字段均为**带协议的完整 origin**（`/v3/config` 已下发协议前缀，且私有化环境
 * 可能是 `http://`），如 `http://copilot-docs.wb-suite.tcs.fsphere.cn`。各端消费时
 * **保留下发的协议**（取其 origin，去掉路径 / query），不强制升到 https；为兼容历史
 * 也接受裸主机名（此时按 https 补全）。
 */
export interface PrivateHostConfiguration {
    /** 腾讯文档私有化域名，带协议 origin（替换 docs.qq.com 系列 / `-docs.` 结构识别）。 */
    docHost?: string;
    /** 腾讯乐享私有化域名，带协议 origin（替换乐享 Web origin 派生 / 可信 origin 白名单）。 */
    lexiangHost?: string;
    /** 腾讯乐享 MCP 私有化域名，带协议 origin（用于主进程 CSP / 信任 URL 白名单放行）。 */
    lexiangMCP?: string;
    /**
     * 网盘（tdrive）私有化域名，带协议 origin（Issue #65281）。
     *
     * 私有化 / 自部署时网盘服务是独立子域（如 `http://copilot-tdrive.wb-suite.tcs.fsphere.cn`）
     * 且可能是 http。网盘 fetch/XHR 受主进程 CSP `connect-src` 管控，主进程据此把该域名
     * 加入放行白名单，否则「打开我的文件」时容量 / 目录列表请求被拦成 "Refused to connect"。
     */
    tdriveHost?: string;
    /**
     * 网盘底层 SMH（COS）存储域名，兼容单值 / 数组两种配置（Issue #65281）。
     *
     * 某些私有化部署把 SMH 存储分散在多个域名 / 多个 bucket 域上，后端可下发字符串数组。
     * 数组时数组内每个域名都会被逐一加入 CSP connect-src 放行白名单并注入 CORS。
     */
    tdriveSmhHost?: string | string[];
}
/**
 * 内置插件配置项
 */
export interface BuiltInPluginConfig {
    /** 插件名称 */
    name: string;
    /** 所属市场名称 */
    marketplaceName: string;
    /** 安装 scope: user | project | project-local */
    scope: 'user' | 'project' | 'project-local';
    /** 是否自动启用，默认 true */
    autoEnable?: boolean;
    /**
     * 只经会话通道（宿主的 `--settings` / session tier）选择的插件：user/project/local
     * 这些持久 scope 里不该有它的 enabledPlugins 记录。宿主声明后，Agent CLI 的内置
     * 插件 reconcile 会把残留的持久记录删掉（历史版本把依赖泄漏到 user scope，#109245）。
     */
    sessionOnly?: boolean;
}
/**
 * 内置插件合并配置项（通过 Unleash 远程下发）
 *
 * 与 product.json 和 /v3/config 的 builtInMarketPlugins 结果合并后使用。
 * 在 BuiltInPluginConfig 的基础上，增加了权限控制字段：
 * - canRemove: 用户是否可以删除该插件
 * - canSwitchoff: 用户是否可以禁用该插件
 * - canEdit: 用户是否可以编辑该插件配置
 */
export interface BuiltInMarketPluginMerge {
    /** 插件名称 */
    name: string;
    /** 所属市场名称 */
    marketplaceName: string;
    /** 安装 scope: user | project | project-local */
    scope?: 'user' | 'project' | 'project-local';
    /** 是否自动启用，默认 true。不传或 undefined 等同于 true，只有显式 false 才禁止自动启用 */
    autoEnable?: boolean;
    /** 用户是否可以删除（卸载）该插件，默认 true。不传或 undefined 等同于 true，只有显式 false 才禁止删除 */
    canRemove?: boolean;
    /** 用户是否可以禁用该插件，默认 true。不传或 undefined 等同于 true，只有显式 false 才禁止禁用 */
    canSwitchoff?: boolean;
    /** 用户是否可以编辑该插件配置，默认 true。不传或 undefined 等同于 true，只有显式 false 才禁止编辑 */
    canEdit?: boolean;
    /**
     * 企业套件下发策略（来自 skill-suite-market sync 的 distribution）。
     * optional=可选安装；mandatory=强制下发（未装静默装、不可卸载/停用，视 silent 隐藏）。
     * 不传等同于非企业强制项，按原有 builtin 语义处理。
     */
    distribution?: 'optional' | 'mandatory';
    /**
     * 静默安装：mandatory 且 silent=true 时静默安装并在成员可操作列表隐藏，仍安装/加载。
     * 与 allow_uninstall=true（canRemove 非 false）互斥。
     */
    silent?: boolean;
}
/**
 * @deprecated 请使用 BuiltInMarketPluginMerge 代替
 */
export type ManagedPluginPolicy = BuiltInMarketPluginMerge;
/**
 * 内置技能配置项
 */
export interface BuiltInSkillConfig {
    /** 技能名称 */
    name: string;
    /** 所属市场名称 */
    marketplaceName: string;
    /** 安装 scope: user | project | project-local */
    scope: 'user' | 'project' | 'project-local';
    /** 是否自动启用，默认 true */
    autoEnable?: boolean;
}
export interface SubagentInfo {
    content: string;
    systemPrompt: string;
    toolPrompt: string;
}
export declare const enum DeploymentType {
    SaaS = "SaaS",
    CloudHosted = "Cloud-Hosted",
    SelfHosted = "Self-Hosted"
}
export interface ChatVariable {
    /** 变量 id */
    id: string;
    /** 变量名 */
    name: string;
    /** 变量类型 */
    type: string;
    /** 描述 */
    description: string;
    /**
     * 该 agent 下不适用/适用
     * ['workspace'] 只在 workspace 下适用
     * ['!workspace'] 只在 workspace 下不适用
     */
    agents?: string[];
    /**
     * 该命令下不适用/适用
     * ['cr'] 只在 cr 下适用
     * ['!cr'] 只在 cr 下不适用
     */
    commands?: string[];
    template?: ChatVariableTemplate;
    disabled?: boolean;
    prompt?: string;
}
export interface ChatVariableTemplate {
    default: string;
    [key: string]: string;
}
export declare enum MergeStrategy {
    /** 完全覆盖替换 */
    Override = "override",
    /** 相同字段覆盖，不同字段合并 */
    Merge = "merge",
    /** 智能合并（如数组对象根据 id/name 合并） */
    SmartMerge = "smartMerge",
    /**
     * 深度智能合并：
     * - 对象数组按 id/name 合并（同 SmartMerge）
     * - 对象内部的 primitive 数组（字符串/数字等）做去重 union 合并
     * 适用于需要在嵌套对象内累积 primitive 列表的场景，例如多个来源各自贡献 agent.models 列表。
     */
    DeepSmartMerge = "deepSmartMerge",
    /** commands 字段使用智能合并，其他字段保持普通合并 */
    CommandsSmartMerge = "commandsSmartMerge"
}
export declare const DEFAULT_MERGE_STRATEGY = MergeStrategy.SmartMerge;
export {};
