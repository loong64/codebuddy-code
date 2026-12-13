/**
 * Daemon Channel Auto-Connect — 自动连接已保存凭证的 channel 实例
 *
 * daemon 启动时：
 * 1. 优先检查 CODEBUDDY_DAEMON_RESTORE_CHANNELS 环境变量（restart 恢复）
 * 2. 否则扫描 ~/.codebuddy/channels/ 下的 instances.json，自动连接有凭证的实例
 *
 * 自动连接走 RemoteControlService.autoConnectChannel：不抢占其他存活进程持有的机器人
 * （持有者退出后自动接回；daemon 优先于普通会话的自动连接），失败按有上限的退避重试，
 * 用户手动断开即取消，不阻塞 daemon 启动。
 *
 * 开关优先级（从高到低）：
 * 1. 环境变量 CODEBUDDY_DAEMON_AUTO_CONNECT_CHANNELS=0/false → 全局禁用
 * 2. settings.json daemonAutoConnectChannels: false → 全局禁用
 * 3. 实例级别 autoConnect: false → 跳过该实例
 * 4. 默认 → 自动连接
 */
import { type IDaemonChannelAutoConnect } from './daemon-protocol.js';
export declare class DaemonChannelAutoConnectImpl implements IDaemonChannelAutoConnect {
    private readonly logger;
    private readonly remoteControlService?;
    private readonly clientRegistry?;
    private readonly settingsManager?;
    connectSavedChannels(): Promise<void>;
    restoreChannels(channelIds: string[]): Promise<void>;
    getConnectedChannelIds(): string[];
    /**
     * Automatic connect for a saved channel. Never takes over a bot another live
     * process already serves: a bot_id + secret only tolerates one subscriber, and
     * a second subscribe kicks the first one off. The service keeps restoring it
     * in the background (holder exit / bounded retry), so this never blocks
     * startup. Returns whether this process is serving it right now.
     */
    private autoConnect;
    /**
     * 检查全局开关是否禁用了自动连接。
     * 优先级：环境变量 > settings
     */
    private isGloballyDisabled;
}
