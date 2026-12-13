/**
 * Goal 默认策略层：文案、prompt 模板、scope id 生成。
 *
 * 全部为纯逻辑，单测里直接 import 即可断言（不依赖 DI / Service）。
 * 业务侧若要定制（i18n、品牌词替换、scope 命名规则）可构造自定义
 * `GoalServicePolicy` 注入到 `GoalServiceImpl.configure()`。
 */
import { ActiveGoal, GoalServicePolicy } from './goal-protocol.js';
export declare const GOAL_CONTINUATION_INSTRUCTIONS: string;
export declare const GOAL_CONTINUATION_REASON = "The full goal is not yet verified; continue working toward it.";
export declare const GOAL_EVALUATION_UNAVAILABLE_MESSAGE = "Goal evaluation unavailable. The goal is preserved; continue the task to retry.";
/**
 * 保留 Stop-hook 的三态 JSON 契约；Goal 专属的完成/阻塞审计借鉴 Codex
 * continuation.md，不修改其它 hook 共用的 evaluator system prompt。
 * prompt-hook-service 自动追加 ARGUMENTS JSON。
 *
 * 评估窗口约束：当同一 session 在历史上设置过多个 goal 时，旧 goal 的
 * 成功响应仍留在 transcript 里。如果不告诉模型"评估窗口"，它很容易把
 * 上一次的 "已完成" 错误地归到当前 goal 头上（实测 deepseek 等网关
 * 会立即返回 ok=true）。`createdAt` 以 ISO 8601 字符串注入，让 evaluator
 * 知道从哪个时刻起的对话才算数。
 */
export declare function buildStopConditionPrompt(goal: ActiveGoal): string;
/**
 * 生成 scope id：`goal:<sessionId>:<nonce>`。
 *
 * 加 nonce 后缀是为了让 onResult 回调的"防漂移"判断生效：用户用 `/goal`
 * 替换当前目标后，旧目标的 hook 评估回调如果延迟到达，能通过对比 scopeId
 * 识别出"我已经不是当前活跃的目标"并 silently ignore，避免对新目标做副作用。
 *
 * nonce 用 8 位 base36 随机数；同进程内冲突概率可忽略。
 */
export declare function generateGoalScopeId(sessionId: string): string;
/**
 * 构造 `/goal <condition>` 设置完成后立即发送给 agent 的"启动消息"。
 *
 * 这条消息会被 GoalServiceImpl.set() fire-and-forget 地通过 agentService.runDefault
 * 投递，让 agent 立刻开始工作；之后 Stop hook 会在 agent 每次自然停下来时
 * 评估目标是否达成。
 *
 * 文本与 Claude Code `/goal` 的注入 prompt 对齐——本质是一段 system-reminder
 * 风格的指令（而非普通 user 提问），目的是：
 *   1. 简短致意 + 立刻开始/继续工作，不要回头问用户做什么；
 *   2. 把 condition 本身当作"指令"消费；
 *   3. 解释 stop hook 的 block 语义（不会让你停下来）；
 *   4. 解释 auto-clear 语义——达成后不要叫用户跑 `/goal clear`，
 *      那只用于"提前放弃"。
 */
export declare function buildGoalKickoffMessage(condition: string): string;
export declare const DEFAULT_GOAL_POLICY: GoalServicePolicy;
