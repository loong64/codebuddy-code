/**
 * Goal 模块的纯工具函数。可被 service / spec / 其他消费方直接 import，
 * 不依赖 DI、不依赖 Session 之外的 runtime。
 */
import type { PromptHookDefinition } from '../../../../../node/hooks/hook-protocol.js';
import type { ActiveGoal, GoalPromptHookCallback, GoalServicePolicy } from './goal-protocol.js';
/**
 * 安全解析 `session.meta.activeGoal`。schema 不合法返回 undefined。
 *
 * 把它做成纯函数后，Service 的两个公开方法（`get` / `restoreFromMeta`）都
 * 不再重复手写 type guard，避免漂移。
 */
export declare function parseActiveGoal(raw: unknown): ActiveGoal | undefined;
/**
 * `/goal clear` 的同义词集合（与 cc 文档对齐，全小写）。
 *
 * 只接受**单 token** 完全匹配——避免误吞自然语句（"/goal stop using xxx" 应作为新的
 * condition 处理，而非清除指令）。
 */
export declare const GOAL_CLEAR_ALIASES: ReadonlySet<string>;
/** 单 token 子命令（含 clear 别名）：不能作为 condition 用结构化 set 提交，否则会被解析成子命令。 */
export declare function isReservedGoalSubcommand(text: string): boolean;
export type GoalSlashCommand = {
    kind: 'show';
} | {
    kind: 'clear';
} | {
    kind: 'pause';
} | {
    kind: 'resume';
} | {
    kind: 'set';
    condition: string;
};
/**
 * 解析一段用户文本是否是 `/goal ...`。
 *
 * 与 AgentSwitch 拦截器同口径地拆掉客户端包裹（`<system-reminder>…</system-reminder>\n<user_query>…</user_query>`
 * 隐藏上下文、`<channel>` 事件信封、命令之后的 `<system-reminder>` 隐藏上下文），返回子命令与需要
 * 原样还原的隐藏上下文（前缀 / 尾随）。命令名后必须是空白或结尾——`/goalx` 不是 `/goal`。
 */
export declare function parseGoalSlash(text: string): {
    command: GoalSlashCommand;
    hiddenContext: string;
    trailingContext: string;
    args: string;
} | undefined;
/**
 * 按当前 policy 与 goal 实例构造一个 prompt-type Stop hook。
 *
 * 抽离成纯函数后，单测可断言：
 *   - hook 类型为 `prompt`
 *   - prompt 文本包含用户 condition
 *   - `treatImpossibleAsAllow` 为 true（CC parity 三态语义）
 *   - `onResult` 回调被原样串联
 *   - 被打断的回合（cancelled / interrupted）不评估
 */
export declare function buildGoalPromptHook(policy: GoalServicePolicy, goal: ActiveGoal, onResult: GoalPromptHookCallback): PromptHookDefinition;
