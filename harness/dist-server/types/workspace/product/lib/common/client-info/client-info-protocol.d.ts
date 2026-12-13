import { BehaviorSubject } from 'rxjs';
export declare const ClientInfoProvider: unique symbol;
export interface ClientInfo {
    /**
     * 机器唯一识别码，在 WebIDE 上可能重复
     */
    machineId: string;
    /**
     * 本次会话 ID，重启 IDE 重置
     */
    sessionId: string;
    /**
     * 运行平台
     */
    platform: string;
    /**
     * 运行平台的版本号
     */
    platformVersion?: string;
    /**
     * 产品名
     */
    productName?: string;
    /**
     * 产品英文名（保证是 ASCII，用于 User-Agent 等场景）
     */
    applicationName?: string;
    /**
     * 产品英文显示名（按企业/租户区分的品牌英文名，如 "China Resources Office"）。
     * 来源见 ProductConfiguration.productNameEn，用于 User-Agent 中按企业区分产品名。
     */
    productNameEn?: string;
    /**
     * 产品版本号
     */
    productVersion?: string;
    /**
     * IDE 类型
     */
    ideType?: string;
    /**
     * 所在平台插件的名称
     */
    pluginName?: string;
    /**
     * 所在平台插件的版本号
     */
    pluginVersion?: string;
    /**
     * 下载渠道（如：official, partner, custom 等）
     */
    downloadChannel?: string;
    /**
     * 自定义 User-Agent 扩展字段，拼接在 UA 末尾
     */
    userAgentExtension?: string;
}
export interface ClientInfoProvider {
    /**
     * 获取客户端信息
     */
    get(): Promise<ClientInfo>;
    readonly clientInfo$: BehaviorSubject<ClientInfo | undefined>;
}
export declare const ENV_CLIENT_INFO_KEYS: Record<keyof Partial<ClientInfo>, string>;
export declare const enum ClientPlatform {
    VSCODE = "VSCode",
    VSCODE_ANY_DEV = "VSCodeAnyDev",
    JETBRAINS_INTELLIJ_IDEA = "JetBrainsIntelliJIdea",
    JETBRAINS_PYCHARM = "JetBrainsPyCharm",
    JETBRAINS_WEBSTORM = "JetBrainsWebStorm",
    JETBRAINS_GOLAND = "JetBrainsGoLand",
    JETBRAINS_APPCODE = "JetBrainsAppCode",
    JETBRAINS_CLION = "JetBrainsCLion",
    JETBRAINS_PHPSTORM = "JetBrainsPhpStorm",
    JETBRAINS_DATAGRIP = "JetBrainsDataGrip",
    JETBRAINS_RUBYMINE = "JetBrainsRubyMine",
    JETBRAINS_RIDER = "JetBrainsRider",
    ANDROID_STUDIO = "AndroidStudio",
    VIM = "Vim",
    NEOVIM = "NeoVim",
    XCODE = "XCode",
    VISUAL_STUDIO = "VisualStudio",
    WEB_CHAT = "WebChat",
    WX_IDE = "WXIDE",
    CODE_BUDDY_IDE = "CodeBuddyIDE",
    CLI = "CLI"
}
export type IDEType = IDETypes | string;
export declare const enum IDETypes {
    VSCode = "VSCode",
    JetBrains = "JetBrains",
    Vim = "Vim",
    XCode = "XCode",
    VisualStudio = "VisualStudio",
    WebChat = "WebChat",
    WXIDE = "WXIDE",
    CodeBuddyIDE = "CodeBuddyIDE",
    CLI = "CLI"
}
/**
 * 用于标记请求跳过 User-Agent 合并的 HTTP Header
 * 当请求头中包含此 header 时，UserAgentHttpInterceptor 将跳过 UA 合并，保留原始 User-Agent
 */
export declare const SkipUserAgentMergeHeader = "X-Skip-User-Agent-Merge";
