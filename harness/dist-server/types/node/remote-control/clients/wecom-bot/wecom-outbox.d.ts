/**
 * 企微出站 outbox：让没有机器人连接的进程（Web UI 智能体 / Agent Home 同事 /
 * 定时任务等 job 进程）也能用 WeComReply。
 *
 * 机器人 WebSocket 只允许一个订阅者，由 daemon / 交互式 cbc 这类「宿主」进程独占
 * （见 channel-connection-lock）。job 进程拿不到连接，所以走文件队列：
 *
 *   job:   写 outbox/<id>.req.json → 轮询 outbox/<id>.res.json
 *   宿主:  认领请求（rename 抢占）→ 用自己的 bridge 发送 → 写结果
 *
 * 不经网关 HTTP、不需要令牌/端口，和 agent-home 的 inbox 同一套落盘纪律。
 * 宿主只在「确有已连接的 bot 客户端」时才认领并写心跳（outbox/.host.json）；
 * job 侧凭心跳判断有无宿主，工具据此决定是否可用。
 * 宿主崩在认领之后：job 等到超时报错，不会重复发送。
 */
import type { WecomOutboundParams, WecomOutboundResult } from './wecom-outbound-sender';
/** 宿主心跳新鲜度：超过则视为没有宿主。 */
export declare const WECOM_OUTBOX_HOST_FRESH_MS = 30000;
/** job 等待宿主回执的上限。 */
export declare const WECOM_OUTBOX_RESULT_TIMEOUT_MS = 90000;
export interface WecomOutboxRequest extends WecomOutboundParams {
    id: string;
    createdAt: number;
    /** 发起请求的 job；宿主据此在发送成功后记 chat→job 绑定。 */
    jobId?: string;
}
export type WecomOutboxResponse = {
    ok: true;
    result: WecomOutboundResult;
} | {
    ok: false;
    error: string;
};
export interface WecomChannelOutboxRequest {
    id: string;
    createdAt: number;
    jobId?: string;
    /** 调用方会话/job 标识，用于在宿主侧隔离记住的 topic_id / post_id。 */
    contextKey?: string;
    /** 调用方 job 的工作区目录（宿主侧先做安全校验再读写文件）。 */
    workspaceRoot?: string;
    input: Record<string, unknown>;
}
export interface WecomChannelOutboxResult {
    content: string;
    error?: string;
}
export type WecomChannelOutboxResponse = {
    ok: true;
    result: WecomChannelOutboxResult;
} | {
    ok: false;
    error: string;
};
export interface WecomChannelOutboxDeps extends Omit<WecomOutboxDeps, 'canClaim'> {
    /** Called before claiming: hosts may yield scoped requests to the owning bot host. */
    canClaim?: (request: WecomChannelOutboxRequest) => boolean;
}
export interface SubmitWecomChannelOutboxOptions extends WecomChannelOutboxDeps {
    timeoutMs?: number;
    signal?: AbortSignal;
}
export type WecomChannelOutboxExecutor = (request: WecomChannelOutboxRequest) => Promise<WecomChannelOutboxResult>;
export interface WecomOutboxDeps {
    homeDir?: string;
    now?: () => number;
    isPidAlive?: (pid: number) => boolean;
    pid?: number;
    /** Called before claiming: hosts must leave requests for other bots in the queue. */
    canClaim?: (request: WecomOutboxRequest) => boolean;
}
export declare function wecomOutboxDir(homeDir?: string): string;
export declare function writeWecomOutboxHostHeartbeat(deps?: WecomOutboxDeps): void;
export declare function clearWecomOutboxHostHeartbeat(deps?: WecomOutboxDeps): void;
/** 是否有活着的宿主在服务出站请求（job 侧用来判断工具是否可用）。 */
export declare function isWecomOutboxHostAlive(deps?: WecomOutboxDeps): boolean;
export interface SubmitWecomOutboxOptions extends WecomOutboxDeps {
    timeoutMs?: number;
    signal?: AbortSignal;
}
export declare function submitWecomOutbox(params: WecomOutboundParams & {
    jobId?: string;
}, options?: SubmitWecomOutboxOptions): Promise<WecomOutboundResult>;
export type WecomOutboxSender = (request: WecomOutboxRequest) => Promise<WecomOutboundResult>;
/**
 * 处理 outbox 里当前所有待发请求。返回处理条数。
 * 认领靠 rename：同一请求只会被一个宿主抢到，不会重复发送。
 */
export declare function drainWecomOutbox(send: WecomOutboxSender, deps?: WecomOutboxDeps): Promise<number>;
export declare function submitWecomChannelOutbox(params: Omit<WecomChannelOutboxRequest, 'id' | 'createdAt'>, options?: SubmitWecomChannelOutboxOptions): Promise<WecomChannelOutboxResult>;
/**
 * 宿主侧处理 job 进程发来的 WeComChannel RPC 请求。返回处理条数。
 * 队列文件使用 `.chreq.json` / `.chres.json` / `.chclaimed`，与 `WeComReply` 的
 * `.req.json` 队列完全隔离。
 */
export declare function drainWecomChannelOutbox(execute: WecomChannelOutboxExecutor, deps?: WecomChannelOutboxDeps): Promise<number>;
