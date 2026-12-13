import { GitInfo } from './repository-protocol.js';
export declare function stripGitCredentials(rawUrl: string): string;
/**
 * 构造 /v3/config 的 `repos` 参数：去凭据 -> 按 URL 去重。
 *
 * 去重按 URL 而不是本地路径：同一远端仓库在多个 checkout / worktree 下本地路径不同，
 * 但 URL 相同，服务端只需要按仓库维度判定一次安全等级。
 *
 * 注意：这里绝不做数量截断。服务端 CheckRepositoriesAllowAICoding 的语义是
 * 「任一仓库禁止即整体拒绝」，在安全判定之前丢仓库等于让被丢弃的仓库绕过检查
 * （P1 安全问题）。仓库数多的工作区必须完整上报，query 体积由去重收敛，
 * 服务端已有批量缓存读 + worker pool + 总耗时预算兜底。
 */
export declare function buildRepoParams(repositories: GitInfo[] | undefined): string[];
