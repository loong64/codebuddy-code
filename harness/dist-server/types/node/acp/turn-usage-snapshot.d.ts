import { type Session, type SessionManager as ISessionManager } from '../../vendor/cbc-core/node/index.js';
import type { ContextUsageBreakdown, ContextUsageItem } from '../../vendor/cbc-shared/node/index.js';
import { type UsageUpdateBuilderAgentManager, type UsageUpdateBuilderLogger } from './usage-update-builder';
/**
 * 结算一轮的上下文 5 类目快照（`codebuddy.ai/usageByCategory`，守恒：
 * sum === contextTokens）。
 *
 * 同一份结果有两种形态：推给宿主的实时帧（上下文环），以及落到 history 的
 * `context-usage` fact（resume / replay 用）。后者不可省：类目需要渲染后的动态
 * instructions 与装载中的 tools，而冷会话 replay 不启动执行器，进程重启后再也算不出来。
 *
 * 因此**每一条执行链的轮末都必须落盘**：ACP（`acp-agent` 的 prompt 收尾）与内嵌
 * server（`server/sessions.ts` 的 run 收尾）。宿主重开已完成会话只做 resume、不跑执行器，
 * 类目只能从这份落盘快照恢复；漏落一条，明细就永久缺失（#198928）。
 *
 * 测量缺失或计算失败不出快照，宿主保留上一帧。
 */
export interface TurnUsageSnapshot {
    readonly contextTokens: number;
    readonly usageByCategory: ContextUsageBreakdown;
    readonly modelId?: string;
}
export declare function buildTurnUsageSnapshot(session: Session, agentManager: Pick<UsageUpdateBuilderAgentManager, 'getDefault'>, logger?: UsageUpdateBuilderLogger): Promise<TurnUsageSnapshot | undefined>;
/** 持久化形态：归属当前对话项，回放按 `contextTokens` 校验后直接挂回终态帧。 */
export declare function turnUsageSnapshotItem(snapshot: TurnUsageSnapshot, parentId: string | undefined, timestamp?: number): ContextUsageItem;
/**
 * 把轮末 5 类目快照落一条 `context-usage` fact，供冷 resume / replay 恢复。
 *
 * 幂等：最近一条快照的 `contextTokens` 与类目完全一致时跳过（重复收尾 / 重试）。
 */
export declare function persistTurnUsageSnapshot(session: Session, snapshot: TurnUsageSnapshot, manager: Pick<ISessionManager, 'appendHistoryFact'>): Promise<void>;
