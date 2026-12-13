/**
 * 企微出站发送：给定一个持有机器人连接的 bridge，把一条出站请求发出去。
 *
 * 由 WecomOutboxConsumer（持有 bot WebSocket 的宿主进程）调用，代 job 进程发送。
 * 参数优先级与 WeComReply 工具契约一致：file_path > file_url > image_url > text。
 * 失败一律 throw，由调用方映射成自己的响应形态。
 *
 * 安全边界：outbox 请求来自另一个进程，里面的路径 / URL 是模型生成的、不可信
 * （企微里的提示注入可以让模型指向凭据文件或内网地址），而读文件、发请求的是持有
 * 机器人连接的宿主进程。所以宿主这里必须自己设防，不能信任 job 侧：
 *   - 本地文件：必须是绝对路径；解析符号链接后不得落在 CLI 数据目录 / 凭据目录里；
 *     只读普通文件，用同一个句柄 stat + 读，不给「校验后被替换」留空档。
 *   - 远程 URL：只允许 http(s)、不带账号密码、目标不得是回环 / 内网 / 链路本地 / 云元数据；
 *     连接走校验过的 DNS 结果（防 DNS 重绑定），重定向逐跳重新校验。
 *   - 三种来源（本地 / URL / data URI）共用同一个 20 MB 上限，远程边下边数、超限立即中断。
 */
import type { WecomChatRoute } from './wecom-binding-store';
export declare const MAX_WECOM_MEDIA_BYTES: number;
export type WecomMediaType = 'image' | 'file' | 'video' | 'voice';
export interface WecomOutboundParams {
    chatId: string;
    text?: string;
    filePath?: string;
    fileUrl?: string;
    imageUrl?: string;
    /**
     * 产生这条消息的那个工作区（job 或本地进程的 cwd）。file_path 只在它下面放行：
     * 路径来自模型、可被企微里的提示注入操纵，黑名单挡不住工作区里的 .env / 自定义密钥，
     * 所以这里默认拒绝，只有命中允许根的文件才读。
     */
    fileRoot?: string;
}
export interface WecomOutboundResult {
    action: 'text_sent' | 'media_sent';
    /** 仅文本：长回复被拆成几条消息。 */
    parts?: number;
    mediaType?: WecomMediaType;
    filename?: string;
}
/** 发送所需的 bridge 最小面（便于测试替身）。 */
export interface WecomOutboundBridge {
    sendReply(chatId: string, text: string): Promise<number>;
    resolveClientForChat(chatId: string): {
        client: {
            instanceId?: string;
            uploadMedia(buffer: Buffer, options: {
                type: WecomMediaType;
                filename: string;
            }): Promise<{
                media_id: string;
            }>;
            sendMediaMessage(chatId: string, type: WecomMediaType, mediaId: string, chatType: 1 | 2): Promise<unknown>;
        };
        platformData?: Record<string, unknown>;
    };
}
/**
 * 从 bridge 当前对该 chat 的解析结果提取可持久化的投递路由。
 * 频道（topic）和缺 chatid 的路由不记（那类会话不支持回到 job）。
 */
export declare function describeWecomChatRoute(bridge: WecomOutboundBridge, chatId: string): WecomChatRoute | undefined;
export declare function detectWecomMediaType(filename: string): WecomMediaType;
export declare function sendWecomOutbound(bridge: WecomOutboundBridge, params: WecomOutboundParams): Promise<WecomOutboundResult>;
