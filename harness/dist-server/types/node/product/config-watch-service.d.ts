import { Application, ApplicationLifecycle, Emitter, Logger } from '@celljs/core';
import { type ICwdService } from '../../workspace/cbc-worktree/lib/node/index.js';
import { DirectoryTrustService } from '../permission/permission-protocol';
import { type IPrewarmStateService } from '../prewarm/prewarm-protocol';
import { ConfigWatchService } from './product-protocol';
export { CONFIG_SUBDIR_NAMES, configSubdirChangeType } from './config-watch-paths.js';
/**
 * 热更新变更类型
 */
export type HotReloadChangeType = 'skills' | 'memory' | 'settings' | 'commands' | 'agents' | 'rules' | 'mcp';
/**
 * 热更新事件
 */
export interface HotReloadEvent {
    /** 变更类型 */
    type: HotReloadChangeType;
    /** 变更的文件路径 */
    filePath: string;
    /** 触发时间 */
    timestamp: number;
}
/**
 * File watcher service for monitoring specific configuration files and triggering hot reload
 *
 * Only watches explicitly configured directories/files:
 * - Skills: .codebuddy/skills/
 * - Memory: CODEBUDDY.md, CODEBUDDY.local.md in .codebuddy/
 * - Settings: settings.json, settings.local.json in .codebuddy/
 * - Commands: .codebuddy/commands/
 * - Agents: .codebuddy/agents/
 * - Rules: .codebuddy/rules/
 *
 * Can be disabled via environment variable: CODEBUDDY_DISABLE_HOT_RELOAD=1
 */
export declare class ConfigWatchServiceImpl implements ConfigWatchService, ApplicationLifecycle<Application> {
    protected readonly logger: Logger;
    protected readonly cwdService: ICwdService;
    protected readonly prewarmState?: IPrewarmStateService;
    protected readonly trust?: DirectoryTrustService;
    private initialized;
    private disposed;
    private watchers;
    private watchedPaths;
    private debounceTimer;
    private readonly debounceDelay;
    /** cwd 变更订阅（用于 PreDestroy 时退订） */
    private cwdChangeSubscription?;
    /** 共享 `.agents/skills` 开关变更订阅（用于 PreDestroy 时退订） */
    private dotAgentsSubscription?;
    /** `.agents/skills` watcher 单飞串行重绑状态，避免并发切换产生泄漏或 ABA 误删 */
    private dotAgentsRebindInFlight;
    private dotAgentsRebindPending;
    /** 全量 watcher 重绑代次：cwd 切换或销毁时递增，防止在途差量/旧重绑回挂过期 watcher */
    private watcherRebindEpoch;
    /** 标记是否已完成首轮 watcher 建立，避免与首个 BehaviorSubject 种子值重复 setup */
    private watchersInitialized;
    /** 热更新是否启用 */
    private hotReloadEnabled;
    /** 热更新变更事件 */
    protected readonly onDidHotReloadEmitter: Emitter<HotReloadEvent>;
    readonly onDidHotReload: import("@celljs/core").Event<HotReloadEvent>;
    /** 监听配置映射 */
    private watchConfigMap;
    /** 延迟启动文件监听的时间（毫秒），给 UI 渲染留出时间 */
    private static readonly WATCH_SETUP_DELAY;
    /** Windows recursive fs.watch gets expensive on large top-level trees. */
    private static readonly WINDOWS_RECURSIVE_WATCH_ENTRY_THRESHOLD;
    initialize(): void;
    private initializeWatchers;
    /**
     * 失效所有 project 级缓存——cwd 变更后调用。
     *
     * 复用 hot-reload 已有的各类清缓存私有方法，等价于把所有 changeType 跑一遍：
     * memory / settings / skill 缓存清空 + ProductManager.sync()（强制重扫，让
     * skill / custom-agents / custom-commands / custom-models 等 WORKSPACE 级
     * provider 基于新 cwd 重新读取 .codebuddy/*）。
     *
     * 设计意图：把「cwd 变了之后该刷哪些 project 级缓存」的知识**内聚**在
     * ConfigWatchService（它本就是 project 级配置的失效协调者 + onDidChangeCwd
     * 订阅者），而不是泄漏到 cli-dispatcher 等调用方。调用方只需 setCwdState，
     * 失效由本服务自治完成，与 watcher 重绑风格一致。
     *
     * 注：ProductManager 在 @genie/product 包，无法反向依赖 agent-cli 的
     * CwdService 自行订阅；由本服务（agent-cli 侧、单向依赖 product）代为触发，
     * 避免架构倒挂。
     */
    private invalidateAllProjectCaches;
    /**
     * 重新绑定文件监听：先卸载所有旧 watcher，再按当前 cwd 重新 setup。
     *
     * 幂等且可重复调用——既用于首轮建立，也用于 cwd 变更后的重绑。
     */
    private rebindWatchers;
    /**
     * 单飞串行调度 `.agents/skills` watcher 重绑：并发开关变更会合并并在上一轮结束后收敛到最新状态。
     */
    private scheduleDotAgentsRebind;
    private drainDotAgentsRebind;
    /**
     * 仅差量重绑共享 `.agents/skills` 的 watcher，避免无关地卸载/重建原生目录监听或清空 settings 缓存。
     */
    private rebindDotAgentsWatchers;
    cleanup(): void;
    /**
     * 检查热更新是否启用
     */
    isHotReloadEnabled(): boolean;
    private getWatchConfigs;
    private setupWatchers;
    /**
     * 根据配置监听路径
     */
    private watchPath;
    private getEffectiveRecursiveWatch;
    /**
     * 根据文件名确定变更类型
     */
    private determineChangeType;
    /**
     * 停止监听路径
     */
    unwatchPath(path: string): void;
    /**
     * 停止所有监听
     */
    unwatchAll(): void;
    /**
     * 因 FD 限制而禁用热更新
     * 当检测到 EMFILE 错误时调用，停止所有监控并禁用热更新
     */
    private disableHotReloadDueToFdLimit;
    /**
     * 获取当前监听的路径列表
     */
    getWatchedDirectories(): string[];
    /**
     * 检查路径是否正在被监听
     */
    isWatching(path: string): boolean;
    /**
     * 带防抖的热更新触发（用于 change 事件）
     */
    private debouncedSync;
    /**
     * 执行热更新
     */
    private performHotReload;
    /**
     * 项目配置目录（如 `<workDir>/.codebuddy`）本身被新建或删除。
     *
     * 目录不存在时 getWatchConfigs 不会为它挂 watcher；删除后重建时旧 watcher 仍绑在已删除的
     * 目录上（inotify 等按 inode 监听），同样收不到新目录内的事件。而 SettingsManager 会缓存
     * 项目 settings「文件不存在」的读取结果，所以要先卸载旧 watcher、按当前磁盘状态补挂，
     * watcher 就位后再按 settings 变更热更新：此后的写入由新 watcher 捕获，此前的写入由这次
     * 失效后的读盘拿到。
     */
    private refreshProjectConfigDir;
    /**
     * 清除 SkillProductProvider 缓存
     */
    private clearSkillCache;
    /**
     * 清除 PluginManager 缓存
     *
     * enabledPluginsCache / installedPluginsCache 等读 PROJECT / PROJECT_LOCAL
     * scope 的 settings（cwd 派生），cwd 变更后必须失效，否则 PluginsProductProvider
     * 沿用旧 cwd 的启用插件列表。clearCache() 内部还会清 marketplace / inline
     * 缓存并 fire onDidChange。
     */
    private clearPluginCache;
    /**
     * 清除 Memory 缓存
     */
    private clearMemoryCache;
    /**
     * 清除 Settings 缓存
     */
    private clearSettingsCache;
    /**
     * 通知 SettingsManager 补发 onDidChange（进程外改动 settings 文件时）。
     */
    private notifySettingsChanged;
    /**
     * 清除 cwd 派生的 MCP scope（PROJECT / LOCAL）配置缓存
     *
     * PROJECT（`<cwd>/.mcp.json`）与 LOCAL（`~/.codebuddy.json` 的 projects[cwd]）
     * 的文件路径都由 cwd 派生。cwd 变更后，之前基于旧 cwd 读到并缓存的这两个
     * scope 已失效——最典型是预热进程：冷启动 cwd 下预读 PROJECT scope（无
     * .mcp.json → 空）并缓存，activate chdir 到带 .mcp.json 的 workspace 后，
     * `list(PROJECT)` 命中旧空缓存，workspace 项目级 MCP 永远加载不出来。
     * invalidateFilesystemScopeCaches 会清掉这两个 scope 并发 changedSubject，
     * 触发 McpManager 在已 settle 时重扫。
     *
     * 注：cwd 无关的 USER scope 不在此清除——普通 cwd 变更（worktree 切换）无需
     * 重读它。预热 activate 场景下 USER 可能被待命期 idle-build latch 成空，那由
     * cli-dispatcher 的 activate 路径显式调 invalidateFilesystemScopeCaches(
     * { includeUser: true }) 处理，不放这里避免误伤普通 cwd 变更。
     */
    private clearMcpConfigCache;
    /**
     * 同步 ProductManager
     * @param force 是否强制重扫（跳过 provider 缓存）。cwd 变更后必须 force，
     *              否则 SkillProductProvider 等会命中旧 cwd 的缓存。
     */
    private syncProductManager;
}
