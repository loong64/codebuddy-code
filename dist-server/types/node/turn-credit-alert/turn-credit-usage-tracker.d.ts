import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type TurnCreditLedger } from './turn-credit-alert-protocol';
/** 一次可计费阶段：同一模型响应可能在助手条目与 model-usage 条目上各带一份，按 identity 去重。 */
export interface TurnCreditStage {
    readonly amount: number;
    readonly identity: string;
}
/**
 * 从会话条目读取一次可计费阶段，与 Harness 积分展示（agent-harness `readPersistedUsageCostStage`）
 * 同口径：只认 `providerData.rawUsage.credit` 与生图/生视频工具结果里的 credit；归一化后的
 * `usage.credit` 不是可靠计费记录，不计入。终态检查点条目携带的是会话累计值，跳过。
 */
export declare function readTurnCreditStage(item: unknown): TurnCreditStage | undefined;
type TrackedSession = Pick<Session, 'inputSubject' | 'meta' | 'conversationRequestId'>;
/**
 * 进程内 Harness（/server）会话没有 AcpUsagePublisher：本轮在主会话 inputSubject 上直接把积分喂给账本。
 * 主 Agent 条目与子代理转发条目（agent-task 以 `_fromSubAgent` 转发到主会话）都经这里；
 * 轮次键与 Hook 同源（resolveTurnKey），子代理积分随主轮次累计。返回取消订阅函数。
 */
export declare function trackTurnCreditUsage(session: TrackedSession, ledger: Pick<TurnCreditLedger, 'add'>): () => void;
export {};
