import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type AcpAgent } from '../acp/acp-protocol';
/**
 * 解析会话当前的活 ACP 连接。
 *
 * 子代理的 `meta.acpConnectionId` 是创建时从主 session 拷的快照；Web 重连后主 session
 * 改绑新连接、旧 AcpAgent 被移除，运行中的子代理按旧 id 查不到。此时回退到提问实际投递的
 * 主 session（`findMainSession`）的当前连接，解析顺序与 SandboxWriteRuleGuard 一致（#89387）。
 *
 * 主 session 自己的连接同样只是线索（#22961）：客户端重连、或另一个连接加载同一 session
 * 后立刻断开，都会让 meta 指向已摘掉的死连接。只按 id 查会永久解析失败，把
 * AskUserQuestion / AskUserForStructuredInput 这类交互工具静默摘出模型工具表——所以
 * id 查不到时统一按 session 扫活实例，主 session 与子代理走同一条兜底。
 */
export declare function resolveSessionAcpAgent(session: Session): AcpAgent | undefined;
