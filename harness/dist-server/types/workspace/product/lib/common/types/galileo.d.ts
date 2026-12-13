/**
 * Galileo（Aegis）监控通道配置
 *
 * 用于控制渲染进程 Aegis 上报与主进程 GalileoExporter 的开关与采样间隔。
 * 由 product.json 顶层 `galileo` 字段下发，在以下位置消费：
 * - apps/workbuddy-desktop/src/main/bootstrap/main-bootstrap.ts（主进程 Aegis 通道开关 + 采样间隔）
 * - apps/workbuddy-desktop/src/renderer/main.tsx（渲染进程 Aegis 初始化）
 * - packages/agent-cli/src/node/galileo/galileo-service.ts（CLI 侧 Galileo 服务开关）
 *
 * 缺省时（patch 未配置该字段）默认不启用，向下兼容历史 product.json。
 */
export interface GalileoConfig {
    /**
     * 是否启用 Galileo / Aegis 上报通道
     *
     * 仅当显式为 `true` 时启用，缺失或非 `true` 视为关闭。
     */
    enable?: boolean;
    /** Aegis /collect 通道使用的 Galileo 项目 ID */
    projectId?: string;
    /** Galileo HTTP(S) 基础地址，不包含 /collect 或 /v1/* 路径 */
    endpoint?: string;
    /**
     * Aegis V2 web SDK 上报地址（仅 renderer / main 进程 Aegis 通道使用）
     *
     * 海外环境下 Aegis web SDK 的上报域名与 NodeSDK OTLP 的域名不同：
     * - NodeSDK（daemon/CLI）→ endpoint（如 sg.tgalileo.com）
     * - Aegis V2 web SDK（renderer）→ aegisEndpoint（如 tgalileo.com）
     *
     * 缺省时 fallback 到 endpoint，保持国内单域名场景兼容。
     */
    aegisEndpoint?: string;
    /**
     * 主进程 Aegis crash 插件的崩溃上报完整地址（含路径，如 https://sg.tgalileo.com/crashReport）
     *
     * 缺省时 SDK 只认 galileotelemetry / sg.tgalileo 等白名单域名，其余一律回落国内地址，
     * 因此海外 patch 必须显式配置。
     */
    crashReportUrl?: string;
    /**
     * Aegis patch 名称（用于上报维度区分不同发行渠道）
     */
    patchName?: string;
    /**
     * 进程性能采样间隔（分钟）
     *
     * 仅接受正数；非法/缺失时由下游 collector 回落到默认常量。
     */
    processPerformanceIntervalMin?: number;
    /**
     * 网络指标采样间隔（分钟）
     *
     * 仅接受正数；非法/缺失时由下游 collector 回落到默认常量。
     */
    networkIntervalMin?: number;
    /**
     * Galileo 上报的应用名称
     *
     * 用于 SetupGalileo({ app }) 参数，缺失时由消费方回落到 'WorkBuddy'。
     */
    app?: string;
    /**
     * Galileo 上报的服务名称
     *
     * 用于 SetupGalileo({ server }) 参数，缺失时由消费方回落到 'Desktop'。
     */
    server?: string;
    /**
     * target 前缀（如 TKE）。缺省时使用 resolveGalileoConfig 调用方传入的默认 platform。
     */
    platform?: string;
    /**
     * Galileo 空间，仅接受 `Production` / `Development`；缺省时由消费方自行决定。
     */
    namespace?: GalileoNamespace;
    /**
     * Galileo 环境名（如 dev / test1 / staging / formal）；缺省时由消费方自行决定。
     */
    envName?: string;
}
export type GalileoNamespace = 'Production' | 'Development';
export type GalileoConfigIssue = 'invalid-endpoint' | 'invalid-namespace' | 'invalid-platform' | 'invalid-env-name' | 'invalid-json' | 'invalid-field-type' | 'missing-app' | 'missing-project-id' | 'missing-server';
export interface ResolvedGalileoConfig {
    enabled: boolean;
    canExportOtlp: boolean;
    canExportAegis: boolean;
    projectId?: string;
    endpoint?: string;
    collectUrl?: string;
    crashReportUrl?: string;
    logsUrl?: string;
    metricsUrl?: string;
    tracesUrl?: string;
    app?: string;
    server?: string;
    /** target 实际使用的前缀：配置 platform 优先，否则为 options.platform。 */
    platform?: string;
    target?: string;
    namespace?: GalileoNamespace;
    envName?: string;
    fingerprint: string;
    issues: GalileoConfigIssue[];
}
export interface ResolveGalileoConfigOptions {
    /** 默认 target 前缀，例如 ElectronApp；配置中的 platform 优先。都缺省时不生成 target。 */
    platform?: string;
}
export declare function resolveGalileoConfig(config: GalileoConfig | null | undefined, options?: ResolveGalileoConfigOptions): ResolvedGalileoConfig;
/**
 * 已废弃的云上沙箱伽利略配置通道：旧 AgentOS 建沙箱时把整体配置 JSON 注入该变量。
 *
 * 新 CBC 不再消费它的内容：变量存在即视为旧云沙箱标记，返回明确关闭结论，
 * 不解析、不告警、不回退 product（#150453 止血）。恢复入口见
 * `CODEBUDDY_GALILEO_CONFIG_V1_ENV`。
 */
export declare const CODEBUDDY_GALILEO_CONFIG_ENV = "CODEBUDDY_GALILEO_CONFIG";
/**
 * 云上沙箱伽利略配置 V1 通道（后续恢复上报的入口）：字段与校验沿用原 JSON 格式。
 *
 * - 存在时只使用 V1：显式关闭或非法值都关闭，不回退旧变量或 product；
 * - 缺失而旧变量存在时关闭（见 `CODEBUDDY_GALILEO_CONFIG_ENV`）；
 * - 两个专用变量都缺失时保留 product 行为（桌面端／独立 CLI 兼容）。
 */
export declare const CODEBUDDY_GALILEO_CONFIG_V1_ENV = "CODEBUDDY_GALILEO_CONFIG_V1";
export type GalileoConfigSource = 'env' | 'product';
export interface EffectiveGalileoConfig {
    config: GalileoConfig | undefined;
    source: GalileoConfigSource;
    /** Env: valid and exportable; product: legacy enable flag for provider compatibility. */
    enabled: boolean;
    resolved: ResolvedGalileoConfig;
    /** Invalid env diagnostics only; intentional disable is not an error. */
    issues: GalileoConfigIssue[];
}
/**
 * "是否启用伽利略"的唯一判定来源（galileo-service 与 trace-provider 共用）。
 *
 * - V1 专用 env 存在：只使用 V1。整体替换 product，并统一校验类型、路由和显式可选值；
 *   无效配置返回关闭结论及 issues，不回落 product，也不看旧变量。显式关闭没有 issues。
 * - V1 缺失、旧 `CODEBUDDY_GALILEO_CONFIG` 存在：视为已废弃的云沙箱配置标记，返回明确
 *   关闭结论。无论旧内容是开关、地址还是坏 JSON 都不解析、不告警、不回退 product（#150453）。
 * - 两个专用 env 都缺失：原样保留 product 与历史 provider 判定；SDK 路由校验也保持既有
 *   行为。这个兼容分支刻意不把旧 product 的 enable 判定改成严格路由校验。
 *
 * "存在"必须用 `!== undefined` 判断（空串是存在，不是缺失）。纯函数：不读全局，env 由
 * 调用方传入（运行时 live 传 `process.env`，兼容 prewarm activate 后的 env merge）。
 */
export declare function resolveEffectiveGalileoConfig(productGalileo: GalileoConfig | undefined, env: Readonly<Record<string, string | undefined>>): EffectiveGalileoConfig;
export declare function normalizeGalileoEndpoint(value: unknown): string | undefined;
