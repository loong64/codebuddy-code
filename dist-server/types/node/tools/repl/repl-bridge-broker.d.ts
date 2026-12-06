/**
 * REPLBridgeBroker —— worker 的 toolCall / replApi / resolve / bridgeOp 落点(主线程)。
 *
 * 三条分流(见 docs/repl-code-mode/mcp-code-mode-design.md §4.1):
 *  - 工具调用 callTool → 主动 checkPermission → 产品交互工具走 nested interruption，
 *    其余 DeferExecuteTool.routeToolCall
 *  - 工具发现 searchTools / describeTool(s) → ToolSearchService(只读,不过权限判定)
 *  - 外部桥   resolve / invoke → BridgeHost
 *
 * agent-cli 对外部桥零业务:只认 BridgeHost SPI,不知道 browser/computer 具体是什么。
 */
import { Session } from '../../../vendor/cbc-core/node/index.js';
import type { RunContext } from '@openai/agents';
import { ReplBrokerPermission } from './repl-broker-permission';
import { BridgeEntry } from './repl-catalog-protocol';
import { BridgeApiDescriptor, BridgeCallOpts, BridgeInvokeOp, BridgeResult, REPLBridgeBroker, type ReplToolCallReply } from './repl-protocol';
export declare class REPLBridgeBrokerImpl extends ReplBrokerPermission implements REPLBridgeBroker {
    resolve(_session: Session, specifier: string): Promise<BridgeApiDescriptor | null>;
    invoke(session: Session, op: BridgeInvokeOp, opts?: BridgeCallOpts): Promise<BridgeResult>;
    listBridges(_session: Session): Promise<BridgeEntry[]>;
    callTool(context: RunContext<Session>, toolName: string, params: Record<string, unknown>, opts?: BridgeCallOpts & {
        expectedMcpOwner?: string;
    }): Promise<ReplToolCallReply>;
    private callToolOnce;
    private callToolImpl;
    /** SDK自主审批不能借用外层cell授权；复用原嵌套审批且绑定同一个内层callId。 */
    private approveSdkTool;
    private presentToolStarted;
    private presentToolResult;
    private callProductInteractionTool;
}
