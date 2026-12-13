/**
 * Worktree 名称自动生成器
 *
 * 生成格式：{形容词}-{名词}-{4位随机ID}
 * 例如：bright-fox-a3f2, calm-owl-7d1e
 *
 * 词库与 Claude Code 保持一致
 */
import type { IWorktreeNameGenerator } from './worktree-protocol.js';
export declare class WorktreeNameGeneratorImpl implements IWorktreeNameGenerator {
    /**
     * 生成 worktree 名称
     * 格式：{形容词}-{名词}-{4位随机ID}
     */
    generate(): string;
    /**
     * 从数组中随机选择一个元素
     */
    private randomPick;
    /**
     * 生成指定长度的随机 ID（十六进制）
     * 使用 crypto 模块确保唯一性
     */
    private generateRandomId;
}
