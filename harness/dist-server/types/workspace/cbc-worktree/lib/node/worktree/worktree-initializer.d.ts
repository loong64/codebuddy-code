/**
 * Worktree 初始化服务
 *
 * 负责 worktree 创建后的初始化工作：
 * - 复制本地设置文件
 * - 配置 Git Hooks 路径
 * - 创建 symlink 目录
 * - 处理 .worktreeinclude 文件
 */
import type { IWorktreeInitializer } from './worktree-protocol.js';
export declare class WorktreeInitializerImpl implements IWorktreeInitializer {
    /**
     * 初始化 worktree
     */
    initialize(mainRepo: string, worktreePath: string): Promise<void>;
    /**
     * 复制本地设置文件
     */
    private copyLocalSettings;
    /**
     * 配置 Git Hooks 路径
     *
     * 按优先级检查 hooks 目录：.husky > .git/hooks
     */
    private configureHooksPath;
    /**
     * 创建 symlink 目录
     *
     * 从 mainRepo 的 settings 文件中读取 worktree.symlinkDirectories 配置。
     * 支持 glob 模式，会展开为实际匹配的路径再创建 symlink。
     *
     * 安全策略：
     * - 去重嵌套路径，避免 symlink 循环
     * - 跳过包含 git tracked 文件的目录，避免 git status 出现虚假变更
     */
    private createSymlinks;
    /**
     * 过滤掉包含 git tracked 文件的目录
     *
     * 如果一个目录下有被 git track 的文件（如通过 git add -f 添加的二进制或 symlink），
     * 将该目录替换为 symlink 会导致 git 认为这些文件被删除，产生虚假的 dirty 状态。
     *
     * 这种目录不适合 symlink，会被跳过并输出提示，让用户知道原因和解决方法。
     */
    private filterDirsWithTrackedFiles;
    /**
     * 将 symlinkDirectories 配置中的 glob 模式展开为具体的相对路径列表
     *
     * 处理逻辑：
     * 1. 非 glob 条目（字面路径）直接保留
     * 2. glob 条目展开为匹配的目录路径
     * 3. 自动去重嵌套：如果父目录已在列表中，跳过其子路径，避免 symlink 循环
     *    例如：同时匹配到 node_modules 和 node_modules/foo/node_modules，
     *    只保留 node_modules，因为子目录已通过父 symlink 覆盖
     */
    private resolveSymlinkEntries;
    /**
     * 检测字符串是否包含 glob 元字符
     */
    private isGlobPattern;
    /**
     * 将用户配置的 glob 模式转换为目录匹配模式
     *
     * 用户可能写带有尾部通配符的模式，也可能不带。
     * 统一处理为匹配目录本身的模式。
     * 剥离尾部通配符后缀，得到目录本身的 glob。
     */
    private toDirectoryGlobPattern;
    /**
     * 去重嵌套路径
     *
     * 如果路径 A 是路径 B 的祖先目录（A 是 B 的前缀），
     * 则移除 B，因为 A 的 symlink 已经覆盖了 B。
     * 这避免了 symlink 循环问题。
     *
     * 例如：输入 ["node_modules", "node_modules/foo/node_modules", "packages/a/node_modules"]
     * 输出 ["node_modules", "packages/a/node_modules"]
     * 因为 "node_modules/foo/node_modules" 已被 "node_modules" 覆盖
     */
    private deduplicateNestedPaths;
    /**
     * 处理 .worktreeinclude 文件
     *
     * .worktreeinclude 文件语法类似 .gitignore，用于指定哪些被 gitignore 的文件需要复制到 worktree
     */
    private processWorktreeInclude;
    /**
     * 使用 git check-ignore 过滤出真正被 .gitignore 忽略的文件
     *
     * 避免使用 git ls-files --exclude-standard 加载全量 ignored 列表，
     * 在大型 monorepo 中该列表可能达数十 MB 导致 maxBuffer 溢出。
     */
    private filterGitIgnoredFiles;
    /**
     * 直接从 mainRepo 的 settings 文件读取 worktree.symlinkDirectories 配置
     *
     * 不使用 SettingsManager 是因为它基于 process.cwd() 定位项目级 settings，
     * 在子目录启动时（如 packages/agent-cli/）会找不到 git 根目录的配置文件。
     * 读取优先级：settings.local.json > settings.json（local 覆盖 project）
     */
    private readWorktreeSymlinkDirs;
    /**
     * 检测路径是否包含路径遍历
     */
    private hasPathTraversal;
    /**
     * 执行 Git 命令
     */
    private executeGitCommand;
}
