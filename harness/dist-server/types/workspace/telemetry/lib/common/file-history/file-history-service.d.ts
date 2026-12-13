import { Logger } from '@celljs/core';
import { ConversationMessage } from './types.js';
/**
 * 文件历史追踪服务接口
 * 提供文件历史追踪的核心功能，避免循环依赖
 */
export declare const FileHistoryServiceInterface: unique symbol;
export interface FileHistoryServiceInterface {
    /**
     * 检查功能是否启用
     */
    isEnabled(): boolean;
    /**
     * 根据对话消息上报文件变更
     * @param conversationMessage 对话消息信息，包含 checkpointService 和 historyService
     */
    reportByConversationMessage(conversationMessage: ConversationMessage): Promise<void>;
}
/**
 * 文件历史服务基础实现
 * 提供默认的空实现，避免循环依赖问题
 */
export declare class FileHistoryService implements FileHistoryServiceInterface {
    protected readonly logger: Logger;
    /**
     * 检查功能是否启用
     * 默认返回 false，具体实现由 plugin-completion 包提供
     */
    isEnabled(): boolean;
    /**
     * 根据对话消息上报文件变更
     * 默认空实现，具体实现由 plugin-completion 包提供
     */
    reportByConversationMessage(_conversationMessage: ConversationMessage): Promise<void>;
}
