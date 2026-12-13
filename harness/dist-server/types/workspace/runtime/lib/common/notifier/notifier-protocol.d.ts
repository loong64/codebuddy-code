export declare const Notifier: unique symbol;
export interface Notifier {
    info(message: string, messageArgs?: (string | number | boolean)[]): Promise<void>;
    warn(message: string, messageArgs?: (string | number | boolean)[]): Promise<void>;
    error(message: string, messageArgs?: (string | number | boolean)[]): Promise<void>;
    infoAction(message: string, messageArgs?: (string | number | boolean)[], ...items: string[]): Promise<string | undefined>;
    sendSystemNotification(options: NotificationOptions): Promise<void>;
}
/**
 * 通知选项接口
 */
export interface NotificationOptions {
    /** 通知标题 */
    title: string;
    /** 通知内容 */
    body: string;
    /** 通知图标（可选） */
    icon?: string;
    /** 通知标签（用于防重复） */
    tag?: string;
    /** 是否需要用户交互 */
    requireInteraction?: boolean;
    /** 是否静音 */
    silent?: boolean;
    /** 自动关闭时间（毫秒，0表示不自动关闭） */
    autoClose?: number;
}
