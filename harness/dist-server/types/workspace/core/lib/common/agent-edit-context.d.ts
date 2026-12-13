/**
 * 全局 Agent 编辑上下文，用于通知各 onDidChangeTextDocument 监听器
 * 当前处于 Agent 会话执行期间，可跳过非关键处理以降低 Extension Host 负载。
 *
 * 问题背景：Agent 通过 editCodeService.instantlyRewriteFile() 修改文件时，
 * VS Code 会触发 onDidChangeTextDocument 事件，导致 7+ 个独立监听器同时激活。
 * 这些监听器中有 5 个在 Agent 对话期间完全没有价值（遥测统计、补全拒绝判定、
 * 文件历史记录等都是面向"用户手动编辑"的），却会增加 Extension Host 的 CPU 负载，
 * 与后台任务叠加后可能导致 UNRESPONSIVE → terminate → ACCESS_VIOLATION。
 *
 * 设计要点：
 * - 会话级粒度：在 Agent turn 开始时 beginSession，整个 turn 结束后 endSession
 * - 不需要 setTimeout 延迟，不需要引用计数，生命周期由 AgentSessionManager 管理
 * - 使用静态方法，无需 DI 即可在 plugin-chat（会话管理层）和 plugin-core/plugin-completion（监听器层）之间共享状态
 * - 监听器通过 isActive 判断是否跳过非关键处理
 */
export declare class AgentEditContext {
    private static _activeCount;
    /**
     * 标记 Agent 会话开始执行。
     * 在 AgentSessionManager.executeAsync() 的 START_RUN 时调用。
     * 支持多会话并发（如 background agent + 前台 agent）。
     */
    static beginSession(): void;
    /**
     * 标记 Agent 会话执行结束。
     * 在 AgentSessionManager.executeAsync() 的 finally 块中调用。
     */
    static endSession(): void;
    /**
     * 当前是否有 Agent 会话正在执行。
     * 非关键 onDidChangeTextDocument 监听器应在此为 true 时跳过处理。
     */
    static get isActive(): boolean;
    /**
     * 重置状态（仅用于测试）。
     */
    static reset(): void;
}
