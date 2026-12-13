/**
 * PR 引用解析器
 *
 * 支持以下格式：
 * - "#123" - GitHub 风格的 PR 编号
 * - "https://github.com/owner/repo/pull/123" - 完整 GitHub PR URL
 * - "https://gitlab.com/owner/repo/-/merge_requests/456" - 完整 GitLab MR URL
 * - "https://cnb.woa.com/owner/repo/-/pulls/1" - 完整 CNB PR URL
 *
 * 注意：pr-123 格式仅作为内部 worktree 名称，不是用户输入格式。
 * 当用户输入 --worktree pr-123 时，应创建名为 pr-123 的普通 worktree。
 */
import type { IWorktreePRParser, PRParseResult } from './worktree-protocol.js';
export declare class WorktreePRParserImpl implements IWorktreePRParser {
    /**
     * 解析 PR 引用
     * @param input 输入字符串
     * @returns 解析结果，如果不是 PR 引用则返回 null
     */
    parse(input: string): PRParseResult | null;
}
