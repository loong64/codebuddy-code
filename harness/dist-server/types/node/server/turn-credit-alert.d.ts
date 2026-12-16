import type { Session } from '../../vendor/cbc-core/node/index.js';
import { type TurnCreditLedger as TurnCreditLedgerContract } from '../turn-credit-alert/turn-credit-alert-protocol';
type TurnCreditLedgerApi = Pick<TurnCreditLedgerContract, 'add' | 'beginTurn' | 'endTurn'>;
/**
 * #85604 单轮积分提醒在 /server（进程内 Harness）入口的轮次登记，对应 ACP 入口 acp-view 的
 * admission beginTurn + AcpUsagePublisher 喂账本 + prompt 收口 endTurn。
 *
 * 只有宿主在 prompt `_meta` 声明了能力的用户轮次才登记；未声明直接返回 undefined，零开销。
 * 返回的收口函数必须在本轮结束时调用：结束提醒并停止累计订阅。
 */
export declare function beginServerTurnCreditAlert(session: Session, runId: string, meta: Readonly<Record<string, unknown>> | null | undefined, resolveLedger?: () => TurnCreditLedgerApi | undefined): (() => void) | undefined;
export {};
