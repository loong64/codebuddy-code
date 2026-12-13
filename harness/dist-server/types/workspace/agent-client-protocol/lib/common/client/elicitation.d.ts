/**
 * 云通道的 `elicitation/create` 应答器。
 *
 * 云沙箱侧 sandbox-proxy 会把 CLI 的 elicitation 转成带 id 的 JSON-RPC Request 推给客户端，
 * 并要求同 id 回 `{action, content?}`。客户端不实现这个方法时，SDK 会代回 cancel，agent 按
 * 「用户没答」取消远端任务 —— 企微 A2A 审批卡因此弹一下就被收掉。
 *
 * 应答器由宿主注入而不是内建：拉起哪种确认 UI 是 Desktop / Web 的事，协议层只负责
 * 「声明能力 + 把请求交给宿主 + 没人接就回 cancel」。返回 `undefined` 表示这张卡不归宿主
 * 处理，客户端按 cancel 收尾。
 */
import type { ClientCapabilities, CreateElicitationRequest, CreateElicitationResponse } from '../sdk.js';
export type ElicitationResponder = (request: CreateElicitationRequest) => Promise<CreateElicitationResponse | undefined>;
/**
 * 应答器不认这张卡（或没有应答器）时怎么收尾。
 *
 * - `cancel`：回 cancel，适用于发起本轮的连接。
 * - `ignore`：不回包，适用于只读旁观同一会话的连接。沙箱把 elicitation 广播给会话的所有
 *   连接并认先到的回包，旁观连接回 cancel 会抢在真正作答方之前把卡取消。
 */
export type ElicitationFallback = 'cancel' | 'ignore';
/**
 * 注册宿主级应答器。云端连接在多处构造（云助理、Web 任务页、项目任务、CE 云会话），
 * 逐个穿参会把宿主细节泄漏进四条装配链，因此按「宿主能力」一次注入。
 * 单条连接可用 `StreamableHttpClientOptions.onElicitationRequest` 覆盖。
 */
export declare function setHostElicitationResponder(responder?: ElicitationResponder): void;
/**
 * 要声明的 elicitation 能力，没有应答器时返回 `undefined`（展开进 capabilities 即为不声明）。
 *
 * 声明与实现必须绑定：声明了不实现，agent 会把 SDK 代回的 cancel 当成「用户没答」直接取消
 * 远端任务。只声明 `form`——`url` 模式的收尾靠 `elicitation/complete`，云通道没接。
 */
export declare function elicitationCapability(override?: ElicitationResponder): Pick<ClientCapabilities, 'elicitation'> | undefined;
/**
 * 应答一次 `elicitation/create`：交给应答器；抛错回 cancel；没人接或不认这张卡按 `fallback` 收尾。
 *
 * `ignore` 返回一个永不结束的 Promise：ACP SDK 并发分发收到的请求，挂起不会阻塞后续帧，
 * 连接关闭时随连接一起丢弃。
 */
export declare function answerElicitation(request: CreateElicitationRequest, options?: {
    override?: ElicitationResponder;
    fallback?: ElicitationFallback;
    onError?: (error: unknown) => void;
}): Promise<CreateElicitationResponse>;
