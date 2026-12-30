/**
 * 进程内（不经 stdio / HTTP）挂接的 ACP 连接标识。
 *
 * Channel SDK（CodeBuddy 小程序）通过 `AcpTransportManager.attach` 以 `channel-sdk-<uuid>` 作为
 * connectionId。共享包与 agent-cli 都需要识别这类宿主（例如没有输入框、不消费排队回填），
 * 统一从这里取前缀与判定，避免各处散落的字符串字面量在重命名时静默失效。
 */
export declare const CHANNEL_SDK_ACP_CONNECTION_PREFIX = "channel-sdk-";
export declare function isChannelSdkAcpConnectionId(connectionId: unknown): connectionId is string;
//# sourceMappingURL=in-process-acp-connection.d.ts.map