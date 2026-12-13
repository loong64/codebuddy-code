/**
 * Git Worktree 功能协议定义
 *
 * Worktree 允许用户在同一仓库中同时拥有多个工作目录，每个目录检出不同分支。
 * 这使得 AI Agent 能够并行开发、零存储开销、安全隔离。
 *
 * @module worktree-protocol
 */
/**
 * DI Symbols for Worktree services
 */
export declare const WorktreeService: unique symbol;
export declare const WorktreeSessionManager: unique symbol;
export declare const WorktreeInitializer: unique symbol;
export declare const WorktreeChangeDetector: unique symbol;
export declare const WorktreeNameGenerator: unique symbol;
export declare const WorktreePRParser: unique symbol;
export declare const CwdService: unique symbol;
/**
 * Worktree 目录名和分支前缀
 */
export declare const WORKTREE_DIR = ".codebuddy/worktrees";
export declare const WORKTREE_BRANCH_PREFIX = "worktree-";
/**
 * Worktree 错误类型
 */
export declare enum WorktreeErrorCode {
    /** 不在 Git 仓库中 */
    NOT_GIT_REPO = "NOT_GIT_REPO",
    /** Worktree 创建失败 */
    CREATE_FAILED = "CREATE_FAILED",
    /** Worktree 删除失败 */
    REMOVE_FAILED = "REMOVE_FAILED",
    /** Git 命令执行失败 */
    GIT_COMMAND_FAILED = "GIT_COMMAND_FAILED",
    /** 初始化失败 */
    INIT_FAILED = "INIT_FAILED"
}
/**
 * Worktree 错误
 */
export declare class WorktreeError extends Error {
    readonly code: WorktreeErrorCode;
    readonly cause?: Error | undefined;
    constructor(code: WorktreeErrorCode, message: string, cause?: Error | undefined);
}
/**
 * Worktree 会话状态
 * 在进程生命周期内维护，贯穿 worktree 的整个生命周期
 */
export interface WorktreeSessionState {
    /** 创建前的工作目录（退出时 chdir 回这里） */
    originalCwd: string;
    /** 进入 worktree 后的当前工作目录（可能是 worktree 下的子目录） */
    enteredCwd: string;
    /** worktree 的绝对路径 */
    worktreePath: string;
    /** worktree 名称（如 "feature-auth"） */
    worktreeName: string;
    /** 分支名（如 "worktree-feature-auth"） */
    worktreeBranch?: string;
    /** 创建前所在分支（如 "main"） */
    originalBranch?: string;
    /** 创建前的 HEAD commit hash（退出时用于变更检测） */
    originalHeadCommit?: string;
    /** Agent 会话 ID */
    sessionId: string;
    /** tmux 会话名（可选，仅 --tmux 时） */
    tmuxSessionName?: string;
    /** 是否通过 Hook 创建（非 Git VCS 场景） */
    hookBased?: boolean;
    /**
     * 是否为「附加到已存在 worktree」的会话（而非本次新建）。
     * 附加会话在退出时永远不自动删除用户预先存在的 worktree，只保留。
     */
    attached?: boolean;
}
/**
 * Worktree 创建结果
 */
export interface WorktreeCreateResult {
    /** worktree 绝对路径 */
    worktreePath: string;
    /** worktree 分支名 */
    worktreeBranch: string;
    /** 创建时的 HEAD commit hash */
    headCommit: string;
    /** 基于哪个分支创建 */
    baseBranch: string;
    /** 是否复用已存在的 worktree */
    existed: boolean;
}
/**
 * Worktree 变更检测结果
 */
export interface WorktreeChangeInfo {
    /** 是否有变更 */
    hasChanges: boolean;
    /** 未提交的文件数（git status --porcelain） */
    uncommittedFiles: number;
    /** 新提交数（未推送，相对于原始 HEAD） */
    unpushedCommits: number;
    /** 变更的文件列表（来自 git status --porcelain，包含状态前缀） */
    changedFiles: string[];
    /** 工作区修改的文件（未暂存，来自 git diff --name-only） */
    modifiedFiles: string[];
    /** 已暂存的文件（来自 git diff --staged --name-only） */
    stagedFiles: string[];
}
/**
 * PR 解析结果
 */
export type PRPlatform = 'github' | 'gitlab' | 'cnb';
export interface PRParseResult {
    /** PR/MR 编号 */
    prNumber: number;
    /** 来源平台（默认 github） */
    platform: PRPlatform;
    /** 仓库所有者（仅 URL 格式时有值） */
    owner?: string;
    /** 仓库名（仅 URL 格式时有值） */
    repo?: string;
}
/**
 * Worktree 创建选项
 */
export interface WorktreeCreateOptions {
    /** PR/MR 编号（基于 PR 创建） */
    prNumber?: number;
    /** PR/MR 来源平台（决定 git fetch ref 格式），默认 github */
    prPlatform?: PRPlatform;
    /** 基础分支（默认使用当前分支的远程版本） */
    baseBranch?: string;
}
/**
 * Worktree 删除选项
 */
export interface WorktreeRemoveOptions {
    /** 是否强制删除（忽略未提交变更） */
    force?: boolean;
    /** 是否删除关联分支 */
    deleteBranch?: boolean;
}
export interface WorktreeExitOperationResult {
    action: 'keep' | 'remove';
    applied: 'keep' | 'remove';
    message: string;
}
export interface WorktreeExitEvent {
    changeInfo: WorktreeChangeInfo;
    worktreePath: string;
    worktreeBranch?: string;
    hasTmux: boolean;
    /** 附加会话（用户预先存在的 worktree）：退出菜单不提供删除选项 */
    attached?: boolean;
}
export declare const registerWorktreeExitEventHandler: (handler: ((event: WorktreeExitEvent) => void) | null) => void;
export declare const setWorktreeExitMenuShowing: (showing: boolean) => void;
export declare const isWorktreeExitMenuShowing: () => boolean;
export declare const triggerWorktreeExitMenu: (event: WorktreeExitEvent) => void;
/**
 * Worktree 服务接口
 */
export interface IWorktreeService {
    /**
     * 创建 worktree
     * @param name worktree 名称
     * @param options 创建选项
     * @returns 创建结果
     */
    create(name: string, options?: WorktreeCreateOptions): Promise<WorktreeCreateResult>;
    /**
     * 检查 worktree 是否存在
     * @param name worktree 名称
     * @returns 是否存在
     */
    exists(name: string): Promise<boolean>;
    /**
     * 删除 worktree
     * @param worktreePath worktree 绝对路径
     * @param options 删除选项
     */
    remove(worktreePath: string, options?: WorktreeRemoveOptions): Promise<void>;
    /**
     * 列出所有 worktree
     * @returns worktree 路径列表
     */
    list(): Promise<string[]>;
    /**
     * 获取 Git 仓库根目录
     * @param cwd 当前目录
     * @returns Git 仓库根目录路径，如果不在 Git 仓库中则返回 undefined
     */
    findGitRoot(cwd: string): Promise<string | undefined>;
    /**
     * cwd 是否在一个 linked worktree 内（非主工作树）。
     * 判据：`git rev-parse --git-dir` 与 `--git-common-dir` 不一致。
     * 非 git 目录返回 false。
     */
    isLinkedWorktree(cwd: string): Promise<boolean>;
    /**
     * 获取当前分支名
     * @param cwd 当前目录
     * @returns 分支名
     */
    getCurrentBranch(cwd: string): Promise<string>;
    /**
     * 获取当前 HEAD commit hash
     * @param cwd 当前目录
     * @returns commit hash
     */
    getHeadCommit(cwd: string): Promise<string>;
}
/**
 * Worktree 会话管理接口
 */
export interface IWorktreeSessionManager {
    /**
     * 创建 worktree 会话
     * @param worktreeName worktree 名称或 true（自动生成）
     * @param options 会话选项
     * @returns 会话状态
     */
    createSession(worktreeName: string | boolean, options?: {
        sessionId?: string;
        tmuxSessionName?: string;
        baseBranch?: string;
    }): Promise<WorktreeSessionState>;
    /**
     * 附加到一个**已存在**的 git worktree 并切换进入，不创建新的 worktree。
     *
     * 与 {@link createSession} 的关键区别：
     * - 校验 `worktreePath` 确实是当前仓库的一个 linked worktree（`git worktree list` 命中，
     *   且不是主工作树）；校验失败抛出 {@link WorktreeError}。
     * - 退出时永远不自动删除该 worktree（`attached: true`），因为它是用户预先存在的工作区。
     *
     * @param worktreePath 已存在 worktree 的路径（绝对或相对当前 cwd）
     * @param options 会话选项
     * @returns 会话状态
     */
    attachSession(worktreePath: string, options?: {
        sessionId?: string;
        tmuxSessionName?: string;
    }): Promise<WorktreeSessionState>;
    /**
     * 获取当前会话
     * @returns 当前会话状态，如果不在 worktree 中则返回 null
     */
    getCurrentSession(): WorktreeSessionState | null;
    /**
     * 保留 worktree（退出时）
     * 切换回原目录，但保留 worktree 和分支
     */
    keepWorktree(): Promise<WorktreeExitOperationResult | undefined>;
    /**
     * 删除 worktree（退出时）
     * 切换回原目录，删除 worktree 和关联分支
     */
    removeWorktree(): Promise<WorktreeExitOperationResult | undefined>;
    /**
     * 处理退出
     * 检测变更并根据情况显示退出选项或自动清理
     * @returns 用户选择的操作
     */
    handleExit(): Promise<WorktreeExitChoice>;
    /**
     * 根据用户选择执行退出操作
     * @param choice 用户选择
     */
    executeExitChoice(choice: WorktreeExitChoice): Promise<WorktreeExitOperationResult | undefined>;
    /**
     * 检查是否在 worktree 会话中
     */
    isInWorktreeSession(): boolean;
}
/**
 * Worktree 初始化接口
 */
export interface IWorktreeInitializer {
    /**
     * 初始化 worktree
     * 执行设置复制、hooks 配置、symlink 创建、worktreeinclude 处理
     * @param mainRepo 主仓库路径
     * @param worktreePath worktree 路径
     */
    initialize(mainRepo: string, worktreePath: string): Promise<void>;
}
/**
 * Worktree 变更检测接口
 */
export interface IWorktreeChangeDetector {
    /**
     * 检测 worktree 中的变更
     * @param worktreePath worktree 路径
     * @param originalHeadCommit 原始 HEAD commit（用于计算新提交数）
     * @returns 变更信息
     */
    detect(worktreePath: string, originalHeadCommit?: string): Promise<WorktreeChangeInfo>;
}
/**
 * Worktree 名称生成接口
 */
export interface IWorktreeNameGenerator {
    /**
     * 生成 worktree 名称
     * 格式：{形容词}-{名词}-{4位随机ID}
     * @returns 生成的名称
     */
    generate(): string;
}
/**
 * PR 解析接口
 */
export interface IWorktreePRParser {
    /**
     * 解析 PR 引用
     * 支持格式：
     * - "#123"
     * - "https://github.com/owner/repo/pull/123"
     *
     * 注意：pr-123 格式仅作为内部 worktree 名称，不是用户输入格式。
     * @param input 输入字符串
     * @returns 解析结果，如果不是 PR 引用则返回 null
     */
    parse(input: string): PRParseResult | null;
}
/**
 * 退出选项
 */
export type WorktreeExitChoice = 'keep' | 'remove' | 'keep-kill-tmux' | 'cancel';
/**
 * 退出菜单 props
 */
export interface WorktreeExitMenuProps {
    /** 是否有 tmux 会话 */
    hasTmux: boolean;
    /** 变更信息 */
    changeInfo: WorktreeChangeInfo;
    /** 选择回调 */
    onSelect: (choice: WorktreeExitChoice) => void;
}
/**
 * CWD 服务接口
 *
 * 独立的 CWD 工具模块，实现三层 fallback 链：
 * AsyncLocalStorage → 全局状态 → process.cwd()
 *
 * 设计说明：
 * - Store 是纯 string（CWD 路径），不是复杂对象
 * - 独立模块，不与 Session 系统耦合
 * - 单点注入：仅在 Agent Tool 的 call() 方法中调用 runWithCwd(cwd, callback)
 * - 透明消费：所有工具通过 getCwd() 获取 CWD
 */
export interface ICwdService {
    /**
     * 设置全局 CWD 状态
     * 主 Agent 切换目录时调用（与 process.chdir() 配合使用）。
     *
     * @param cwd 新的工作目录路径
     * @param notify 是否通过 {@link ICwdService.onDidChangeCwd} 广播变更。
     *   **默认 false（向前兼容）**：worktree / sandbox 等历史调用方之前就不依赖
     *   变更监听，保持静默；仅预热（prewarm）场景在 chdir 后传 `true`，驱动
     *   ConfigWatchService 等订阅方重绑文件监听 + 失效 project 级缓存。
     */
    setCwdState(cwd: string, notify?: boolean): void;
    /**
     * 在指定 CWD 下运行（子代理使用）
     * 单点注入：仅在 Agent Tool 的 call() 方法中调用
     * @param cwd 工作目录路径
     * @param callback 要执行的异步函数
     * @returns callback 的返回值
     */
    runWithCwd<T>(cwd: string, callback: () => Promise<T>): Promise<T>;
    /**
     * runWithCwd 作用域内的目录，供只想知道「当前异步上下文有没有被换目录」的调用方使用。
     * 不在作用域内时返回 undefined，不回退全局状态或 process.cwd()。
     */
    getScopedCwd(): string | undefined;
    /**
     * 获取当前 CWD
     * 优先级：AsyncLocalStorage → 全局状态 → process.cwd()
     * @returns 当前工作目录路径
     */
    getCwd(): string;
    /**
     * 响应式 CWD 变更源。
     *
     * ⚠️ 触发时机（强调）—— 只在以下两种情形推送，其余一概静默：
     *   1. 订阅瞬间收到一次「当前 cwd」种子值（BehaviorSubject 语义，供首轮初始化）；
     *   2. {@link ICwdService.setCwdState} 以 `notify=true` 调用、且 cwd 确实变化时。
     * 默认 `setCwdState`（notify 省略/false）、相同 cwd、`runWithCwd` 子代理临时
     * 切换、裸 `process.chdir` 均**不**会触发。因此非预热场景（worktree / sandbox）
     * 维持旧的静默行为，不触发订阅方。
     *
     * 设计意图：CwdService 是 cwd 的唯一收口点，把变更做成可订阅流，
     * 任何模块（ConfigWatchService / memory / mcp 等）都能在 cwd 变化后
     * 自行处理，而无需在各处硬编码「chdir 之后记得调 xxx」。
     *
     * 典型订阅方：
     * - ConfigWatchService：cwd 变 → unwatchAll + 重新 setupWatchers
     * - 预热进程：activate 后 chdir + setCwdState(cwd, true) → 自动触发上述重绑
     */
    readonly onDidChangeCwd: import('rxjs').Observable<string>;
}
