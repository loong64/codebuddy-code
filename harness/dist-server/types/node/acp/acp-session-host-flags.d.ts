/** 无人值守入口标记：wb 的 headless daemon 注入，桌面端与 IDE 不设置。 */
export declare const ENV_WORKBUDDY_UNATTENDED = "WORKBUDDY_UNATTENDED";
/**
 * 只有「WorkBuddy 宿主 + 无人值守入口」才把普通工具拒绝交回模型续跑。
 *
 * WorkBuddy Desktop 与 wb CLI 共用 `CODEBUDDY_HOST=workbuddy-desktop`，只看宿主不足以区分：
 * 桌面端是人在审批框上点「拒绝」，期望停止本轮；wb 没有可交互的审批界面，拒绝来自策略或超时，
 * 交回模型继续才符合无人值守语义。IDE / Web UI 等其它 ACP 宿主一律保持「拒绝即终止」。
 */
export declare function shouldFeedbackAcpToolRejection(env?: NodeJS.ProcessEnv): boolean;
/**
 * 与 `webUiAcp` 一样属于传输态而不是会话身份：同一 id 的会话可能被复用，必须按连接重盖，
 * 非无人值守连接要主动删除，避免留下上一连接的标记。只活在内存，不进 jsonl。
 */
export declare function syncAcpToolRejectionFeedbackFlag<T extends {
    options?: object;
}>(session: T, enabled?: boolean): void;
