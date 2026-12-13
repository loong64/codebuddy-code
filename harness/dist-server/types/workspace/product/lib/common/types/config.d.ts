import { LegacySecurityCenterDefaults } from './security-center.js';
/**
 * Credit 购买引导配置
 * 当特定错误码触发时，显示引导用户购买 Credit 的 Banner
 */
export interface CreditPurchaseActionConfig {
    /** 按钮文案 - 中文 */
    labelZh: string;
    /** 按钮文案 - 英文 */
    labelEn: string;
    /** 跳转链接，默认为空字符串，需通过远程配置下发 */
    url: string;
    /** 是否展示按钮，默认 false，需通过远程配置开启。开启后仅个人版（enterpriseId 为空）用户展示 */
    showButton?: boolean;
    /** 展示形态：inputBanner 展示输入框上方引导条；缺省沿用调用方默认引导 */
    presentation?: 'inputBanner' | 'messageCenter';
}
export interface ChannelBrandingEntryConfig {
    /** Relative bundled resource path for the welcome-page logo. */
    welcomeLogo?: string;
    /** Accessible alt text for the channel logo. */
    welcomeLogoAlt?: string;
}
export interface ChannelBrandingConfig {
    /** Environment variable used to identify the business channel. */
    envKey?: string;
    /** Channel value to branding resource mapping. */
    channels?: Record<string, ChannelBrandingEntryConfig | string>;
}
export interface TuringSdkConfiguration {
    /** TuringShield custom channel id configured before the first token request. */
    channelId?: number;
    /** Device-token request timeout in milliseconds. */
    requestTimeoutMs?: number;
    /** TMF report server required by the overseas macOS TuringShield SDK (`setupTMFHTTPServer`). */
    tmfServerUrl?: string;
}
export interface RemoteConfiguration {
    url?: string;
    disabled?: boolean;
    refreshInterval?: number;
    limitHintCN?: string;
    limitHint?: string;
    gitStashInfoTimeout?: number;
    gitStatusMaxLength?: number;
    projectInfoTimeout?: number;
    projectInfoFileMaxCount?: number;
    webFetchTimeout?: number;
    webFetchLength?: number;
    webFetchCacheTimeout?: number;
    webSearchResultMaxLenght?: number;
    webSearchTimeout?: number;
    /**
     * 恶意域名库的固定 HTTPS 分发地址。
     *
     * `/v3/config` 只下发该 COS URL；具体版本通过对象的 `x-cos-meta-source-version`
     * （上游发布日期）响应头发现，`x-cos-meta-sha256` 只在缺日期时作退路，
     * 避免每天更新远端产品配置。
     */
    threatDatabaseUrl?: string;
    blacklistURLs?: string[];
    blacklistDomains?: string[];
    blacklistCommands?: string[];
    customAgentMaxStep?: number;
    customAgentMaxCount?: number;
    mcpSchemaUrl?: string;
    mcpOauthTimeout?: number;
    /**
     * 海外桌面版内置 Outlook MCP 的 Microsoft Entra public-client 配置。
     *
     * clientId 不是秘密；桌面包严禁携带 client secret。OAuth 使用 PKCE +
     * localhost 随机端口回调，权限 scope 由客户端代码固定，远端配置不能扩权。
     */
    outlookMcp?: {
        enabled?: boolean;
        clientId?: string;
        /** common / organizations / consumers / fixed tenant UUID */
        tenantId?: string;
    };
    enterpriseLimitHintCN?: string;
    enterpriseLimitHint?: string;
    /** 生图工具超时时间（毫秒） */
    imageGenTimeout?: number;
    /** Skill 安全检测场景使用的 app key */
    skillSecurityAppKey?: string;
    /** 企业自建 Buddy 技能签名下载允许的 HTTPS origin，由部署产品配置提供。 */
    enterpriseBuddySkillDownloadOrigins?: string[];
    /** SkillHub 公网社区市场 X-API-Key 头值，未下发时请求不带该头由服务端决定 */
    skillhubKey?: string;
    /** custom/专享版用户数据目录名（相对用户 Home 目录） */
    customUserDataDir?: string;
    /** QIMEI36 app key，按操作系统区分配置 */
    qimei36AppKey?: Partial<Record<NodeJS.Platform, string>>;
    /** Tencent T-Sec TuringShield desktop SDK configuration. */
    turingSdk?: TuringSdkConfiguration;
    /** Credit 购买引导配置，key 为错误码 */
    creditPurchaseActions?: Record<string, CreditPurchaseActionConfig>;
    /** Business-channel welcome branding, keyed by an env-provided channel id. */
    channelBranding?: ChannelBrandingConfig;
    /** 微信分享配置（appid + 分享页完整 URL） */
    wechatShare?: {
        appid?: string;
        /** 生产环境分享页完整 URL */
        sharePageUrl?: string;
        stagingAppid?: string;
        /** 预发环境分享页完整 URL */
        stagingSharePageUrl?: string;
        /** @deprecated 使用 sharePageUrl 代替 */
        baseUrl?: string;
    };
    allowSkills?: string[];
    /**
     * 本地自定义模型设置（各 plan / 每个计划的模型及参数）的 CDN 配置 URL。
     * 由 `/v3/config` 的 `config` 子对象下发，客户端 fetch 该 URL 拿到 JSON 后交给 resolver。
     * 未下发 / fetch 失败 / JSON 非法时，走本地默认 URL 兜底；仍失败则回退 TS DEFAULT。
     */
    customModelSettingsUrl?: string;
    /**
     * 灵感 playbook 静态资源 baseUrl（末尾不带 /），#92395 起改由远端下发。
     * 未下发时 agent-ui 侧等待 5s 后降级，灵感页资源不可用。
     */
    playbookBaseUrl?: string;
    /**
     * 灵感口令识别正则（正则字面量字符串，如 `"/【Buddy\s*一下】\s*\$?(\d{8})(?!\d)/"`），
     * #98006 起改由远端下发，字段名对齐 `/v3/config` 的 `config.InspirationCodeRule`。
     * 远端未下发时，客户端用官方口令文案的同一条规则兜底，避免分享口令在端内完全无反应（#198284）。
     * 远端规则非法时仍忽略，不把非法 pattern 当成可识别。
     */
    InspirationCodeRule?: string;
    /**
     * 「内部模型」判定规则（正则字面量字符串，如 `"/^(hunyuan-|hy\\d)/i"`），#208416 起改由
     * 远端下发，端上不再维护模型 id 硬编码名单。仅在模型自身 `labels` 未声明
     * `enterprise:internal` / `enterprise:external` 时用于测模型 id；未下发 / 规则非法时
     * 一律按外部模型展示（宁可提示数据安全，也不误标为内部）。字段名对齐后端
     * `/v3/config` 下发的 `config.EnterpriseInternalLabelRule`。
     */
    EnterpriseInternalLabelRule?: string;
    /** 安全中心遗留的本地默认沙箱规则（defaultSandboxRules）；强制托管策略已移至顶层 clientSecurity。 */
    securityCenter?: LegacySecurityCenterDefaults;
}
