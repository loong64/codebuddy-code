type CraftButtonOpType = 'rollback_version' | 'revert_version';
export interface CheckPointRequest {
    checkPoint: string;
    files: CheckPointFile[];
    scene: string;
    actionCode: CraftButtonOpType;
}
interface CheckPointFile {
    path: string;
    version: string;
}
export interface CheckPointCreateTelemetry {
    conversationId: string;
    fileCount: number;
}
export interface CheckPointRestoreTelemetry {
    conversationId: string;
    fileCount: number;
    versionCount: number;
}
export interface CheckPointRevertTelemetry {
    conversationId: string;
    fileCount: number;
    versionCount: number;
}
export {};
