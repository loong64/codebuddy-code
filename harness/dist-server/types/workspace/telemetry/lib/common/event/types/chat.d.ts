export interface ChatClickTelemetry {
    messageId: string;
    conversationId: string;
    content: string;
}
export interface ChatVoteTelemetry {
    chatSource: 'chat';
    conversationId: string;
    messageId: string;
    requestId: string;
    vote: 'like' | 'dislike';
    suggestionTypes: string;
    modelId: string;
}
/** 页面名称 */
type PAGE_NAME = 'home' | 'chat' | 'mcp' | 'history' | 'activity';
/** 文件操作类型 */
type FILE_ACTION_CODE = 'accept_single_file' | 'reject_single_file';
export interface PageClickTelemetry {
    page: PAGE_NAME;
    button: string;
}
export interface PageExposureTelemetry {
    page: PAGE_NAME;
}
export interface PageLoadTelemetry {
    page: string;
    /** 插件初始化时间 */
    actionAt: number;
    /** 开始加载 webview 时间 */
    triggerAt: number;
    /** 加载完成时间 */
    finishAt: number;
    cost: number;
}
export interface FileReceivingRejectionTelemetry {
    conversationId: string;
    conversationRequestId: string;
    conversationMessageId: string;
    requestId: string;
    scene: 'ask' | 'craft';
    actionCode: FILE_ACTION_CODE;
    files: [{
        path: string;
    }];
}
export {};
