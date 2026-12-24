import { Session } from '../../vendor/cbc-core/node/index.js';
import { NotificationType } from '../../vendor/cbc-shared/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { SettingsManager } from '../settings/settings-protocol';
import { type ModNotifyResult, type TerminalNotificationResult, type TerminalNotificationSendOptions, TerminalNotificationService } from './notification-protocol';
/**
 * 终端通知服务实现
 *
 * 负责发送终端通知，使用现代终端支持的 OSC 协议
 * 支持用户自定义首选通知渠道，或自动选择最佳协议
 */
export declare class TerminalNotificationServiceImpl implements TerminalNotificationService {
    private static readonly MAX_NOTIFIED_TURNS;
    protected readonly logger: Logger;
    protected readonly settingsManager: SettingsManager;
    /**
     * 记录已实际发出完成/空闲/显式 Push 通知的 `(sessionId, lastUserMessageId)` 复合键（LRU 淘汰），
     * 防止同轮次内重复弹出 AGENT_COMPLETED 与 60s IDLE_PROMPT，且避免乱序完成时旧轮次覆盖新轮次。
     */
    private readonly notifiedTurns;
    sendNotification(message: string, title?: string, notificationType?: NotificationType, session?: Session, options?: TerminalNotificationSendOptions): Promise<void>;
    /**
     * Tool-triggered notification (model calling PushNotificationTool).
     * Bypasses the hooks-only NotificationType whitelist that sendNotification applies —
     * a tool call is an explicit, deliberate request to notify the user.
     */
    sendToolNotification(message: string, title?: string, session?: Session): Promise<TerminalNotificationResult>;
    private dispatchToolNotification;
    notifyForMod(message: string, title: string): Promise<ModNotifyResult>;
    private toTurnKey;
    private isTurnAlreadyNotified;
    private markTurnNotified;
    /** The official channel name of the one that writes: the person's choice, or the one `Auto` resolves to. */
    private channelOf;
    private resolveSessionTitle;
    /**
     * Select/generate the OSC sequence for the preferred channel, wrap for tmux if needed,
     * and write it synchronously to the terminal. Caller is responsible for try/catch + BEL fallback;
     * settingsManager.get() failures must also degrade to BEL.
     */
    private dispatchOscSync;
    /** Best-effort BEL fallback, swallows its own errors (last resort, nothing left to fall back to). */
    private fallbackToBel;
    /**
     * 根据用户指定的通知渠道生成 OSC 序列
     */
    private generateNotificationByChannel;
    private shouldSendNotification;
}
