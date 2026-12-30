import { type AgentsSkillRoots } from '../skills/agents-skill-roots';
import type { HotReloadChangeType } from './config-watch-service';
/**
 * Workspace-root MCP config filenames (PROJECT scope).
 *
 * `resolveMcpFilePath(PROJECT)` resolves `<cwd>/.mcp.json` then `<cwd>/mcp.json`.
 * Both must be watched so that a `.mcp.json` provisioned/changed AFTER the
 * one-shot prewarm-activate cwd-change re-read still triggers a cache
 * invalidation + rescan (otherwise the empty PROJECT scope stays latched and
 * project-level MCP tools never reach the model — see clearMcpConfigCache).
 */
export declare const MCP_PROJECT_FILENAMES: readonly ['.mcp.json', 'mcp.json'];
/**
 * Config subdirectories under `.codebuddy/` (project) and `~/.codebuddy/` (user)
 * that get their own recursive watcher. The parent-dir watcher also watches for
 * these names so that CREATING one of them mid-session (e.g. the LLM writing a
 * first agent file into a brand-new `agents/`) triggers a watcher rebind + sync
 * without requiring a restart.
 */
export declare const CONFIG_SUBDIR_NAMES: readonly ['agents', 'skills', 'commands', 'rules'];
/** Map a config subdir name to its hot-reload change type. */
export declare function configSubdirChangeType(filename: string): HotReloadChangeType | undefined;
/**
 * 监听目录配置
 */
export interface WatchConfig {
    /** 目录路径 */
    path: string;
    /** 是否递归监听 */
    recursive: boolean;
    /** 变更类型 */
    changeType: HotReloadChangeType;
    /** 文件过滤器（可选，默认监听所有文件） */
    fileFilter?: (filename: string) => boolean;
    /** 项目配置目录在本目录下的条目名（仅 workDir watcher 设置），见 refreshProjectConfigDir */
    projectConfigDirName?: string;
    /** 标记仅服务于共享 `.agents/skills` 的 watcher，供运行时开关精准重绑 */
    skillsOnly?: boolean;
}
/**
 * 获取需要监听的目录配置列表
 */
export declare function buildWatchConfigs(shared: AgentsSkillRoots): Promise<WatchConfig[]>;
