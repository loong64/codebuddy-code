/**
 * 上下文消耗 5 类目 · turn 级增量计算（stream 帧专用）。
 *
 * 背景：`prompt_end` 等语义快照节点走 `computeSessionUsageByCategory` 全量计算，
 * 每次都要 `resolveSystemInstructions`（await 动态 agent instructions）。若让流式
 * 每 250ms 也走全量，会反复重跑动态 prompt/plugin 初始化并阻塞控制面 RPC —— 这正是
 * 历史上 `stream` 被排除在 `ACP_USAGE_CATEGORY_SNAPSHOT_SOURCES` 之外的根因。
 *
 * 本模块把成本拆开：
 * - **turn 内不变量**（systemPrompt 动态渲染结果 + tools/mcp/skills 桶）：建缓存时
 *   resolve **一次**，后续 stream 帧复用，彻底消除每帧重跑 instructions。
 * - **turn 内变量**（history 派生的 systemPrompt hidden section / conversation / 图片）：
 *   history 在 turn 内 append-only，按 `processedHistoryCount` 只累加新增项。
 * - **compact**（history 被截断/重写）：`lastProcessedItemRef` 前缀失配即回退——**只重扫
 *   history，保留 systemPrompt/tools 缓存**（compact 不改主 agent instructions，符合
 *   「压缩是一次对话操作、不失效 systemPrompt」的约束）。
 *
 * 数值一致性：与全量 `UsageByCategoryCalculator.compute` 共用 `collectHistoryItemChars`
 * 提取逻辑，`weighted` 逐字符可加（item 边界不切代理对），故
 * `weighted(Σparts) === Σ weighted(part)`，增量结果与全量严格一致。
 */
import type { Session } from '../../vendor/cbc-core/node/index.js';
import { type UsageByCategory } from './usage-by-category-calculator';
import { type UsageUpdateBuilderAgentManager, type UsageUpdateBuilderLogger } from './usage-update-builder';
/** 分类统计只依赖「基座 agent + 会话视图」这一对能力。 */
export type UsageCategoryAgentManager = Pick<UsageUpdateBuilderAgentManager, 'getDefault' | 'sessionScopedAgentView' | 'sessionScopedMcpTools'>;
/** turn 级增量缓存（挂在 PublisherState 上，跨 stream 帧复用）。 */
export interface IncrementalByCategoryState {
    /** turn 归属：requestId 变即换 turn，缓存整体作废重建（re-resolve instructions）。 */
    requestId: string | undefined;
    /** set_agent 失效判据：session.agentName 变即重建（换 agent = 换 instructions/tools）。 */
    agentName: string;
    /** turn 内不变量（建缓存时 resolve 一次动态 instructions，避免每帧重跑）。 */
    systemPromptWeight: number;
    toolsWeight: number;
    mcpWeight: number;
    skillsWeight: number;
    /** history 派生的累加权重（append-only 增量；compact 前缀失配时只重置这部分）。 */
    sysHistoryWeight: number;
    convWeight: number;
    imagePieces: number;
    /** 已累加到的 history 长度；下一帧只处理 [processedHistoryCount, len)。 */
    processedHistoryCount: number;
    /** 已处理前缀末项引用；compact 重写 history 时引用不等 → 前缀失配回退重扫。 */
    lastProcessedItemRef: unknown;
}
export interface ComputeIncrementalResult {
    /** 本帧的 5 类目结果；降级/无效时为 undefined（UI 复用上一次缓存值）。 */
    usageByCategory: UsageByCategory | undefined;
    /** 更新后的缓存（供 PublisherState 回写）；降级时为 undefined（作废避免脏累加）。 */
    cache: IncrementalByCategoryState | undefined;
}
/**
 * 建立 turn 级增量缓存：只 resolve 一次动态 instructions + 会话工具视图。
 *
 * 失败时返回 undefined（调用方降级为「不写分类」），不抛错。
 *
 * 单独导出是因为 server 链路需要**在 turn 起点**预热：运行中的 `input` 帧在同步
 * 投递路径上，没有 await 的机会，只能复用提前建好的缓存逐帧增量累加（#181962）。
 */
export declare function createIncrementalUsageByCategoryCache(params: {
    session: Session;
    agentManager: UsageCategoryAgentManager;
    requestId: string | undefined;
    logger?: UsageUpdateBuilderLogger;
}): Promise<IncrementalByCategoryState | undefined>;
/**
 * 同步累加 history 增量并分配出本帧的 5 类目。
 *
 * 只做字符扫描与守恒分配（history 在 turn 内 append-only，未处理部分通常只有 0~2 条），
 * 不 await、不重跑动态 instructions——这正是它能挂在同步投递路径上的原因。
 * compact 重写已处理前缀时只重置 history 累加项，保留 systemPrompt/tools 缓存。
 */
export declare function measureIncrementalUsageByCategory(cache: IncrementalByCategoryState, session: Session, used: number): UsageByCategory;
/**
 * 计算 stream 帧的增量 usageByCategory。
 *
 * @param cache 上一帧遗留缓存（首帧为 undefined）
 * @param used  当前上下文占用 token（= usage_update.used），作为守恒分配分母
 */
export declare function computeIncrementalUsageByCategory(params: {
    cache: IncrementalByCategoryState | undefined;
    session: Session;
    agentManager: UsageCategoryAgentManager;
    used: number;
    requestId: string | undefined;
    logger?: UsageUpdateBuilderLogger;
}): Promise<ComputeIncrementalResult>;
