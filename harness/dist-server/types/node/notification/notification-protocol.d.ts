import { Session } from '../../vendor/cbc-core/node/index.js';
import { NotificationType } from '../../vendor/cbc-shared/node/index.js';
import { ProgressState } from '../utils/osc-protocol-utils';
export interface TerminalNotificationSendOptions {
    /** 跳过同轮次去重（例如回合失败告警不应被此前 mid-turn PushNotification 吞掉） */
    bypassTurnDedup?: boolean;
}
export declare const TerminalNotificationService: unique symbol;
export interface TerminalNotificationService {
    sendNotification(message: string, title?: string, notificationType?: NotificationType, session?: Session, options?: TerminalNotificationSendOptions): Promise<void>;
    /**
     * Tool-triggered notification (model calling PushNotificationTool).
     * Bypasses the hooks-only NotificationType whitelist in sendNotification.
     */
    sendToolNotification(message: string, title?: string, session?: Session): Promise<TerminalNotificationResult>;
    /**
     * A Mod's `$.ui.notify`: the same channel the person's `preferredNotifChannel` names, answered as the
     * official `UiNotifyResult`. Returns `{ isSent: false, reason: 'no-surface' }` when no writable TTY is
     * available or the terminal write fails (no bell fallback: the Mod is told).
     */
    notifyForMod(message: string, title: string): Promise<ModNotifyResult>;
}
export type TerminalNotificationSkipReason = 'disabled' | 'non_interactive' | 'no_tty' | 'error' | 'filtered';
export type TerminalNotificationResult = {
    sent: true;
    channel: string;
} | {
    sent: false;
    reason: TerminalNotificationSkipReason;
};
export type ModNotifyResult = {
    isSent: true;
    channel: 'iterm2' | 'iterm2_with_bell' | 'kitty' | 'ghostty' | 'terminal_bell';
} | {
    isSent: false;
    reason: 'disabled' | 'no-channel' | 'no-surface' | 'refused';
};
export declare const ProgressSyncService: unique symbol;
export interface ProgressSyncService {
    start(session: Session): Promise<void>;
    stop(sessionId: string): void;
    updateProgress(state: ProgressState, percentage?: number): void;
    clearProgress(): void;
}
