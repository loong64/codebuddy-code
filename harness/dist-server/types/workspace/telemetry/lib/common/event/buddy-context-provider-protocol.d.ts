/**
 * Buddy 应用归属上下文提供者（WorkBuddy）
 *
 * 用于在 `/v2/report` 事件公共字段中注入 `buddyId` / `buddyName`，让 BI 能按
 * Buddy 应用维度切分全量上报数据。详见
 * - 字段定义：`event-protocol.ts::BuddyEventPayload`
 * - 注入处理器：`processors/buddy-processor.ts::BuddyEventProcessor`
 * - Desktop daemon 实现：`packages/workbuddy-server/src/telemetry/buddy-context-store.ts`
 *
 * 设计原则
 * - **同步读取**：`getSync()` 必须无 I/O 副作用。切换 Buddy 时由 renderer 主动
 *   推送到 daemon 内存，读侧只查缓存，可以在每条事件上调用。
 * - **通用版为空串**：未切换到任何 Buddy 应用时返回 `{ buddyId: '', buddyName: '' }`，
 *   而不是 undefined —— BI 侧靠 `buddyId === ''` 判定通用版，语义比"字段缺失"明确。
 * - **可选注入**：非 WorkBuddy 宿主（VSCode 插件、CLI）不注册实现，processor
 *   以 `@Optional()` 注入后表现为 no-op。
 */
export declare const BuddyContextProvider: unique symbol;
export interface BuddyContext {
    /** Buddy 应用 ID：applicationId 优先，回落 templateId；通用版为空串 */
    buddyId: string;
    /** Buddy 应用名称；通用版为空串 */
    buddyName: string;
}
export interface BuddyContextProvider {
    /**
     * 同步读取当前 Buddy 应用归属。
     *
     * 实现必须保证零 I/O，可在 hot path 上调用。尚未就绪时返回 undefined，
     * 事件正常上报但缺省 buddy 字段。
     */
    getSync(): BuddyContext | undefined;
}
