/**
 * /goal 终态展示用的格式化辅助函数。集中存放是为了让 chat-view 的
 * GoalResultMessageBox 与 input/panel 的 GoalRecapPanel 共享同一套
 * "(6s · 1 turn · 12.4k tokens)" 文案，避免视觉漂移。
 *
 * 全部纯函数，没有 React / DI 依赖；UI 之外（spec、SDK consumer）也可直接
 * 引用。
 */
/**
 * Token 数 humanize：
 *   - <1000：原样展示（如 "437"）
 *   - >=1000：保留一位小数的 k 单位（如 "12.4k"）
 *   - >=1_000_000：保留一位小数的 M 单位（防御极端长会话）
 *
 * 阈值与 cc 行为对齐——cc 在小数量级仍展示原始值，避免 "0.4k" 这种丢精度文案。
 */
export declare function formatGoalTokenCount(tokens: number): string;
/**
 * 把 (durationMs, turns, tokens) 渲染为 cc 同款 "(6s · 1 turn · 12.4k tokens)"
 * 字符串。语义细节：
 *   - duration: 向上取整到 1 秒，避免在测试 / 极快 case 显示 "0s"
 *   - turn: 单/复数切换
 *   - token: 单/复数切换；>=1000 时 humanize 为 "12.4k" 形式
 */
export declare function formatGoalStats(durationMs: number, turns: number, tokens: number): string;
