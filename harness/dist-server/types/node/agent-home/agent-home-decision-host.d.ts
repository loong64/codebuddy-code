/**
 * Agent Home 同事的 canUseTool 只把工具权限交给分身。
 * 直接调用的 AskUserQuestion 已在本会话的中断队列中，按原调用 id 等待用户作答；
 * REPL 内的提问由 REPL 自己入队，不经过这里的权限回调。
 */
import { type Session } from '../../vendor/cbc-core/node/index.js';
type Decision = {
    method: 'resolveApproval';
    id: string;
    decision: 'allow' | 'allowAll' | 'deny' | 'rejectAndExitPlan';
} | {
    method: 'respondToWidget';
    entryId: string;
    value: string;
};
/** 与 resolveCanUseTool 一致：只跳过本模块的权限回调，保留独立问答宿主。 */
export declare function isAgentHomeDecisionHost(session: Session): boolean;
/**
 * job 收件箱收到控制信封时先问这里：这张卡是不是我们挂出去的宿主裁决。
 * 返回 true 表示已经被这里消费，不要再按频道/中断队列那套去匹配。
 */
export declare function settleAgentHomeDecision(entryId: string, decision: Decision, source: 'user' | 'job'): boolean;
/**
 * 给同事会话占住 canUseTool 席位。重复调用安全；不是同事就不动（返回 false）。
 */
export declare function ensureAgentHomeDecisionHost(session: Session): boolean;
export {};
