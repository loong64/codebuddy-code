import { NotificationOptions, Notifier } from './notifier-protocol.js';
export declare class DefaultNotifier implements Notifier {
    info(message: string, messageArgs?: (string | number | boolean)[]): Promise<void>;
    infoAction(message: string, messageArgs?: (string | number | boolean)[], ...items: string[]): Promise<string | undefined>;
    warn(message: string, messageArgs?: (string | number | boolean)[]): Promise<void>;
    error(message: string, messageArgs?: (string | number | boolean)[]): Promise<void>;
    protected formatMessage(message: string, messageArgs?: (string | number | boolean)[]): string;
    sendSystemNotification(options: NotificationOptions): Promise<void>;
}
