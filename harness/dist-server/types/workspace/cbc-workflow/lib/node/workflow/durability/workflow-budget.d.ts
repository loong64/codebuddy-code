/**
 * WorkflowBudgetImpl + WorkflowBudgetFactoryImpl —— 共享池预算。
 *
 * 单一职责:per-run 的 token 计数器。
 *
 * 语义:
 * - total === undefined ⇒ 无限,reserve/deduct 都是 no-op,remaining() = Infinity
 * - total 设了 ⇒ reserve(est):若 spent + est > total → 抛 BudgetExceeded;否则只校验,不真的扣分
 *               deduct(act):actually spent,真实加到 spent
 *
 * "reserve 不真扣"是有意:Claude Code 的语义是只在 result 回来后才计入,但 spawn 前要先看预算够不够。
 * 所以 reserve = 校验门槛,deduct = 真实落账。两者解耦。
 */
import type { WorkflowBudget, WorkflowBudgetFactory } from '../workflow-protocol.js';
export declare class WorkflowBudgetFactoryImpl implements WorkflowBudgetFactory {
    create(total: number | undefined): WorkflowBudget;
}
