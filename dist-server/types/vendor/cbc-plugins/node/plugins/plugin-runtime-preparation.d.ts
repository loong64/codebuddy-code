import type { ActivePluginRuntimeEntry, PluginComponents, PluginInfo, PluginSettings, PluginWorkspaceRuntimePreparation } from './plugin-protocol';
/** Read only the allowed standalone settings, without loading any plugin components. */
export declare function readPluginSettings(directory: string | undefined, manifestSettings?: PluginSettings): Promise<PluginSettings | undefined>;
/**
 * Marketplace that the IDE ships its built-in personas in (craft, ask, plan,
 * ptc, dream, history-search). The CLI does not own this marketplace.
 */
export declare const BUILTIN_PERSONA_MARKETPLACE_NAME = "codebuddy-builtin";
/**
 * A built-in IDE persona that is enabled only through a persistent settings
 * layer. The IDE installs these as enabled and disables them afterwards, and
 * shares `~/.codebuddy/settings.json` with the CLI, so a leftover `true` there
 * is a leak rather than a choice. Session-scoped enablement (`cli` layer, host
 * session, session roots) has no persistent scope and is never matched.
 *
 * Only plugins that declare `settings.agent` qualify, so non-persona plugins of
 * the same marketplace are unaffected.
 */
export declare function isPersistentBuiltinPersonaSettings(marketplaceName: string | undefined, agentSetting: unknown, scope: string | undefined): boolean;
export declare function isPersistentBuiltinPersona(entry: ActivePluginRuntimeEntry): boolean;
export declare function shouldSuppressPersistentBuiltinPersona(plugin: PluginInfo): Promise<boolean>;
/** Prepare an ordered snapshot; publication and component caches belong to the caller. */
export declare function preparePluginRuntime(plugins: readonly PluginInfo[], loadComponents: (plugin: PluginInfo) => Promise<PluginComponents | undefined>, options?: {
    readonly signal?: AbortSignal;
    readonly pluginIds?: ReadonlySet<string>;
    /** A required host input may reject instead of publishing a partial snapshot. */
    readonly onLoadError?: (plugin: PluginInfo, error: unknown) => void;
    /** 在读取组件之前排除已知不应激活的插件，避免将其加载失败当成会话失败。 */
    readonly suppressBeforeLoad?: (plugin: PluginInfo) => boolean | Promise<boolean>;
    /** 已解析组件的最终过滤；两种过滤均保留安装状态并记录在 `suppressedPluginIds`。 */
    readonly suppress?: (entry: ActivePluginRuntimeEntry) => boolean;
}): Promise<PluginWorkspaceRuntimePreparation>;
//# sourceMappingURL=plugin-runtime-preparation.d.ts.map