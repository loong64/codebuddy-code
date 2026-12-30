/**
 * 守恒分配函数 —— 把 totalTokens 按 5 类目权重分配到非负整数桶里，sum 严格守恒。
 *
 * 分配策略：
 * - 静态类目（systemPrompt / tools / mcp / skills）直接按其估算 token 取整，
 *   不参与随对话轮次变化的归一化。这样在系统提示词、工具、MCP 未变化时，
 *   它们的展示值不会随对话内容/图片增减而漂移。
 * - conversation 承接剩余量（used - 静态类目之和），吸收本轮实际消耗与静态
 *   估算之间的差异。
 * - 仅当 used 小于静态估算之和时，把 used 按静态类目自身比例缩放分配、
 *   conversation 归 0；此时不混入 conversation 估算，避免对话内容反推静态值。
 *
 * 算法：floor 分配 + 按余数从大到小补 1。
 */
export type UsageByCategoryKey = 'systemPrompt' | 'conversation' | 'tools' | 'mcp' | 'skills';
export declare function distributeWithConservation(estimates: Record<UsageByCategoryKey, number>, totalTokens: number): Record<UsageByCategoryKey, number>;
