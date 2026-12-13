export declare enum IdeLifecycleActionType {
    Start = "start",
    Heartbeat = "heartbeat",
    End = "end",
    Performance = "performance"
}
export declare enum IdeChatMode {
    Ask = "ask",
    Agent = "agent"
}
export interface IdeLifecycleTelemetry {
    action: IdeLifecycleActionType;
    text?: string;
    downloadChannel?: string;
}
export declare enum IdeComponentType {
    Figma = "figma",
    TDesign = "tdesign",
    MUI = "mui",
    Shadcn = "shadcn"
}
export interface IdeComponentTelemetry {
    type: string;
}
export interface IdeComponentSendTelemetry {
    type: string;
    mode: string;
    conversationId: string;
    requestId: string;
    messageId: string;
    modelId: string;
    modelName: string;
}
export interface IdePictureClickTelemetry {
    source: string;
}
export interface IdePictureUploadTelemetry {
    mode: string;
    conversationId: string;
    requestId: string;
    messageId: string;
    modelId: string;
    modelName: string;
    source: string;
}
export interface IdeIntergrationClickTelemetry {
    type: string;
    id: string;
}
export interface IdeIntergrationAuthTelemetry {
    type: string;
    id: string;
}
export interface IdeIntergrationAuthResultTelemetry {
    type: string;
    id: string;
    isSuccessful: boolean;
    source?: string;
}
export interface IdeIntegrationCompletionTelemetry {
    type: string;
    id: string;
    url: string;
}
export interface IdeSandboxCreateLinkTelemetry {
    mode: string;
    conversationId: string;
    requestId: string;
    messageId: string;
    modelId: string;
    modelName: string;
}
export interface IdeBrowserPreviewModifyTelemetry {
    source: string;
    snippet: string;
}
export interface IdeBrowserSizeChangeTelemetry {
    source: string;
    snippet: string;
}
export interface IdeCommandCreateTelemetry {
    id: string;
}
export interface IdePlanActionTelemetry {
    action: 'build' | 'viewPlan' | 'viewTodos' | 'download' | 'update' | 'sendDiff';
    conversationId: string;
    name: string;
    status: 'prepare' | 'ready' | 'building' | 'finished';
    parts: string;
    todoStatus: string;
}
export interface WorkspaceFileChangeTelemetry {
    workspaceName: string;
    workspaceId: string;
    fileCount: number;
    coreFeatureTriggered?: boolean;
}
