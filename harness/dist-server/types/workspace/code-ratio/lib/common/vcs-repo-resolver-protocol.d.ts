import { VcsType } from '../../../telemetry/lib/common/index.js';
/**
 * `CodeRatioRepoResolver` 协议（DI Symbol + 接口 + 工具函数）。
 *
 * 设计目标：
 *   - 把 IDE / CLI 各自的实现统一到一个协议下，避免每个调用方再各自重新声明 Symbol
 *     （不同 Symbol 会导致 DI 容器解析失败）。
 *   - 协议本身只依赖 Node 标准库（path），不依赖 vscode / fs，可放在最底层的
 *     `@genie/code-ratio` 包里被任何 IDE / CLI / Web 实现共享。
 *
 * 历史背景：
 *   - 协议最初放在 `packages/agent-craft/src/common/code-ratio/`（T4）。
 *   - T6 调整为 plugin-core，由 plugin-completion / plugin-chat / agent-craft 共用。
 *   - 之后引入 plugin-core ⇄ chat-sdk ⇄ agent-sdk ⇄ agent-craft 的项目引用环，
 *     因此再次下沉到 `@genie/code-ratio` 这一最干净的下层包，作为公共协议。
 *     IDE 侧（plugin-core 的 `VCSRepoResolver`）和 CLI 侧（agent-cli 的
 *     `CwdRepoResolver`）继续各自 `@Component(CodeRatioRepoResolver)` 注册。
 */
export interface CodeRatioRepoContext {
    /** VCS 类型；旧实现未返回时调用方按 git 兼容。 */
    vcsType?: VcsType;
    /** 仓库远端 URL（已脱敏） */
    repoUrl: string;
    /** 当前分支名 */
    repoBranch: string;
    /** 文件相对仓库根目录的 POSIX 相对路径 */
    relativeFilePath: string;
}
export declare const CodeRatioRepoResolver: unique symbol;
export interface CodeRatioRepoResolver {
    /**
     * 把绝对文件路径解析到 repo 上下文。
     * 失败（非绝对路径、文件不在任何仓库内、仓库信息不完整）返回 undefined。
     */
    resolve(absoluteFilePath: string): CodeRatioRepoContext | undefined;
    /**
     * 返回当前 workspace 对应仓库的根目录绝对路径（fsPath）。
     * 多仓库场景下返回 `currentRepository` 的 root；没有则 undefined。
     *
     * 主要给 fs-file-reader 做相对路径 → 绝对路径的兜底使用。
     */
    getCurrentRepoRoot(): string | undefined;
}
/**
 * 把绝对路径转成相对仓库根的 POSIX 相对路径。
 *
 * - 如果绝对路径在仓库根之外，返回 undefined，让上层跳过上报。
 * - 统一使用 POSIX 分隔符，符合对外协议 `filePath` 的 POSIX 风格要求。
 */
export declare function toPosixRelative(repoRoot: string, absoluteFilePath: string): string | undefined;
