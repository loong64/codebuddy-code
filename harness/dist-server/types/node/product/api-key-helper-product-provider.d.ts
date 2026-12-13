import { Deferred, Logger } from '@celljs/core';
import { ProductConfiguration, ProductProvider, ProductProviderContext } from '../../workspace/product/lib/common/index.js';
import { FileSystem } from '../../workspace/runtime/lib/common/index.js';
import { CliProvider } from '../cli/cli-protocol';
import { DirectoryTrustService } from '../permission/permission-protocol';
import { SettingsManager } from '../settings/settings-protocol';
import { ShellService } from '../shell/shell-protocol';
/**
 * 通过配置中的环境变量或 apiKeyHelper 动态获取 token。
 *
 * 除注册为聚合 `ProductProvider` 外，同时以类自身作为 DI token 自绑定
 * （复用 PluginsProductProvider / SkillProductProvider 模式），供需要"仅获取
 * token"能力的消费方（如 CliCustomTokenAuthenticationStorageImpl）精确获取本实例。
 */
export declare class ApiKeyHelperProductProvider implements ProductProvider {
    priority: number;
    protected readonly fs?: FileSystem;
    protected readonly logger: Logger;
    protected readonly settingsManager: SettingsManager;
    protected readonly shellService: ShellService;
    protected readonly directoryTrustService: DirectoryTrustService;
    protected readonly cliProvider: CliProvider;
    protected cachedToken: string | null;
    protected lastFetchTime: number;
    protected fetchingDeferred: Deferred<string | null> | undefined;
    protected ttl: number;
    /** Host-owned auth can preserve its environment without changing process globals. */
    protected getEnvironment(): NodeJS.ProcessEnv;
    protected syncProduct(): void;
    /**
     * 检查缓存是否过期
     */
    protected isCacheExpired(): boolean;
    /**
     * 清除缓存
     */
    protected clearCache(): void;
    protected cleanBearerToken(token: string): string;
    /**
     * 初始化 TTL 配置
     * 从环境变量读取并验证 TTL 值,只在初始化时执行一次
     */
    protected initializeTTL(): void;
    init(): void;
    /**
     * 安全校验:判断当前生效的 apiKeyHelper 是否来自项目级配置
     * (`.codebuddy/settings.json` 或 `.codebuddy/settings.local.json`)。
     * 这两个文件位于 cwd 下,可能由攻击者通过 git 仓库分发。
     *
     * 实现对齐 Claude Code `isApiKeyHelperFromProjectOrLocalSettings`:
     * 直接判断"项目作用域定义的值是否等于当前生效值"——只要相等就视为
     * 项目作用域生效,需要在执行前确认目录信任。
     *
     * @see Claude Code: src/utils/auth.ts#isApiKeyHelperFromProjectOrLocalSettings
     */
    protected isApiKeyHelperFromProjectOrLocalSettings(): Promise<boolean>;
    /**
     * 判断当前是否为非交互(non-interactive) session,对齐 Claude Code
     * `getIsNonInteractiveSession()` 语义:`-p / --print` 或 stdout 非 TTY
     * 或 `HEADLESS=true` 等场景下,没有 TUI 可弹 trust 对话框。
     *
     * 这些场景的 cwd 必然来自用户主动调用(脚本 / IDE 集成 / CI),与
     * "用户被诱导 cd 进恶意仓库再敲 codebuddy" 的攻击场景不同,
     * 因此放行 apiKeyHelper 执行(沿用 Claude Code 的判定)。
     */
    protected isNonInteractiveSession(): boolean;
    /**
     * 执行 API Key Helper 脚本
     * 从 settings 读取脚本路径并执行,返回原始输出。
     *
     * 安全门(对齐 Claude Code `_executeApiKeyHelper`):
     * 当 apiKeyHelper 来自项目作用域且目录尚未信任、且当前不是 non-interactive
     * session 时,推迟执行——这是 0-click RCE 的修复点。
     *
     * 注意时序:`ProductManager` 在 @PostConstruct 里会立刻 sync() 一次,此时
     * TUI 还没渲染信任对话框,`isTrustDirectory` 还是初值 false。这次 sync 不应
     * 当成"拒绝"对用户报红——它只是"还没轮到信任确认"。
     *
     * 关键:这里**不能** await isTrustDirectoryPromise。provide()/executeHelperScript
     * 跑在 sync 链路上,一旦在此阻塞,整个 sync 会卡住,信任对话框/后续 UI 都要
     * 等很久才出来。所以未信任时直接放弃本次执行(返回 null),让 sync 立即收尾;
     * 用户点信任后,init() 里订阅的 isTrustDirectoryPromise 回调会清缓存并重新
     * sync(),那次 sync 时 isTrustDirectory 已为 true,helper 正常执行拿到 token。
     */
    protected executeHelperScript(): Promise<string | null>;
    /**
     * 执行 API Key Helper 脚本并获取 Token
     * 此方法包含 TTL 缓存逻辑
     */
    protected fetchTokenFromHelper(): Promise<string | null>;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
    /**
     * 按 provide() 的优先级解析出最终 token（不构造 ProductConfiguration），供认证 storage
     * 在 headless 慢路径直接取 token 用——避免为拿一个 helper token 而 await 整轮
     * ProductManager.doSync()（含 Cloud/Models 等网络 provider）。
     *
     * 优先级与 provide() 完全一致：
     *   1. process.env[CODEBUDDY_AUTH_TOKEN]
     *   2. settings.env[CODEBUDDY_AUTH_TOKEN]
     *   3. apiKeyHelper 脚本（trust gating 仍在 executeHelperScript 内）
     *
     * @returns 清洗掉 `Bearer ` 前缀的 token；无任何来源时返回 null。
     */
    resolveToken(): Promise<string | null>;
}
