/**
 * Claw 模块多通道 IM 集成埋点事件类型定义
 *
 * 4 个核心事件，零新增字段，全部复用现有宽表字段：
 * type / action / status / isSuccessful / messageErrorCode / cost / presentAt / maxRetries / mode
 *
 * 另有 4 个锁屏（lock-screen）恢复相关事件，用于观测系统休眠/唤醒后
 * Claw 通道的重连表现。
 */
/** Claw 配置操作埋点 */
export interface ClawConfigActionTelemetry {
    /** 通道类型：weixinBot / wechatkf / wecomaibot / feishu / dingtalk / qq / yuanbao / agentos */
    type: string;
    /** 操作类型：add / modify / remove / enable / disable */
    action: string;
    /** 连接模式：websocket / webhook / polling（polling 仅 weixinBot） */
    mode?: string;
    /** 操作是否成功 */
    isSuccessful: boolean;
    /** 操作耗时(ms) */
    cost?: number;
    /** 失败时的错误码：E_CONN_TIMEOUT / E_AUTH_FAILED / E_INVALID_CONFIG / E_UNKNOWN */
    messageErrorCode?: string;
}
/** Claw 通道连接埋点 */
export interface ClawChannelConnectionTelemetry {
    /** 通道类型 */
    type: string;
    /** 触发动作：connect / disconnect / reconnect / failed / token_refresh */
    action: string;
    /** 当前连接状态：connecting / connected / disconnected / failed */
    status: string;
    /** 连接模式：websocket / webhook / polling */
    mode?: string;
    /** 本次动作耗时(ms)，connect / reconnect / failed 时有值 */
    cost?: number;
    /** 累计重试次数，reconnect / failed 时有值 */
    maxRetries?: number;
    /** 是否成功（action=connect 时上报） */
    isSuccessful?: boolean;
    /** 失败时的错误码：E_CONN_TIMEOUT / E_AUTH_FAILED / E_MSG_RATE_LIMIT / E_UNKNOWN */
    messageErrorCode?: string;
}
/** Claw 消息上行埋点 */
export interface ClawMessageUpstreamTelemetry {
    /** 对话 ID */
    conversationId: string;
    /** IM 平台原始消息 ID */
    messageId: string;
    /** 系统内部请求 ID（用于关联下行消息） */
    requestId: string;
    /** 通道类型：feishu / wecomaibot / qq / dingtalk / yuanbao / weixinClawBot / wechatkf 等 */
    type: string;
    /** 消息媒体类型：text / image / voice / video / file / event / other */
    mode?: string;
    /** 消息处理耗时(ms)，后置补充 */
    cost?: number;
    /** 处理状态：received / processed / duplicate / failed */
    status: string;
    /** 失败时的错误码 */
    messageErrorCode?: string;
}
/** Claw 消息下行埋点 */
export interface ClawMessageDownstreamTelemetry {
    /** 对话 ID */
    conversationId: string;
    /** 本次回复的消息 ID */
    messageId: string;
    /** 关联的上行消息请求 ID */
    requestId: string;
    /** 通道类型：feishu / wecomaibot / qq / dingtalk / yuanbao / weixinClawBot / wechatkf 等 */
    type: string;
    /** 回复消息媒体类型：text / image / voice / video / file / other */
    mode?: string;
    /** 当前阶段：send / ack / failed */
    action: string;
    /** 投递状态：sending / delivered / failed / timeout */
    status: string;
    /** 发送发起时间戳(ms) */
    presentAt: number;
    /** 总投递耗时(ms)，ack / failed 时有值 */
    cost?: number;
    /** 当前已重试次数 */
    maxRetries?: number;
    /** 本阶段是否成功 */
    isSuccessful: boolean;
    /** 失败时的错误码：E_CONN_TIMEOUT / E_AUTH_FAILED / E_MSG_RATE_LIMIT / E_DELIVERY_FAILED / E_UNKNOWN */
    messageErrorCode?: string;
}
/** Claw 锁屏唤醒检测埋点 */
export interface ClawLockScreenResumeDetectedTelemetry {
    /** 休眠时长(ms)，可估算时有值 */
    sleepDurationMs?: number;
    /** 观测窗口内累计唤醒次数 */
    resumeCountInWindow: number;
    /** 是否进入风暴模式（短时间内频繁唤醒） */
    stormMode: boolean;
}
/** Claw 唤醒后重连完成埋点 */
export interface ClawLockScreenResumeReconnectDoneTelemetry {
    /** 参与重连的通道总数 */
    totalChannels: number;
    /** 重连成功的通道数 */
    succeededChannels: number;
    /** 重连失败的通道数 */
    failedChannels: number;
    /** 各传输方式的通道分布，如 { websocket: 3, webhook: 1 } */
    transportDistribution: Record<string, number>;
    /** 本轮批量重连总耗时(ms) */
    elapsedMs: number;
    /** 是否处于风暴模式 */
    stormMode: boolean;
}
/** Claw 唤醒后首条入站消息埋点 */
export interface ClawLockScreenFirstInboundAfterWakeTelemetry {
    /** 通道 ID */
    channelId: string;
    /** 传输方式：websocket / webhook / polling */
    transport: string;
    /** 距重连完成到首条入站消息的间隔(ms) */
    elapsedSinceReconnectDoneMs: number;
}
/** Claw 传输方式分布快照埋点 */
export interface ClawLockScreenTransportDistributionTelemetry {
    /** 各传输方式的通道分布，如 { websocket: 3, webhook: 1 } */
    transportDistribution: Record<string, number>;
    /** 通道总数 */
    totalChannels: number;
}
