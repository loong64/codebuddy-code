/**
 * 文件历史收集器类型定义
 * 基于 copilot/inference/v2/inference.proto 的 FileHistoryReq 定义
 */
/**
 * FileChangeType 文件变更类型
 * 对应 proto: enum FileChangeType
 */
export declare enum FileChangeType {
    CHANGE_TYPE_UNKNOWN = 0,// 未知
    INSERT = 1,// 插入
    DELETE = 2,// 删除
    REPLACE = 3,// 替换
    FORMAT = 4,// 格式化
    RENAME = 5,// 重命名
    SAVE = 6
}
/**
 * ChangeReason 变更原因
 * 对应 proto: enum ChangeReason
 */
export declare enum ChangeReason {
    REASON_UNKNOWN = 0,// 未知
    USER_INPUT = 1,// 用户输入
    COMPLETION_ACCEPT = 2,// 代码补全接受
    FORMAT_DOCUMENT = 3,// 代码格式化
    UNDO = 4,// 撤销操作
    REDO = 5,// 重做操作
    PASTE = 6,// 粘贴
    CUT = 7,// 剪切
    FIND_REPLACE = 8,// 查找替换
    REFACTOR = 9,// 重构
    OTHER = 10
}
/**
 * GitStatus Git 文件状态
 * 对应 proto: enum GitStatus
 */
export declare enum GitStatus {
    GIT_STATUS_UNKNOWN = 0,// 未知
    UNMODIFIED = 1,// 未修改
    MODIFIED = 2,// 已修改
    ADDED = 3,// 新增
    DELETED = 4,// 删除
    RENAMED = 5,// 重命名
    UNTRACKED = 6,// 未跟踪
    CONFLICT = 7
}
export interface Location {
    line: number;
    character: number;
}
export interface TextRange {
    start: Location;
    end: Location;
}
export interface DiffStatistics {
    lines_added: number;
    lines_deleted: number;
    characters_added: number;
    characters_deleted: number;
}
export interface WorkspaceInfo {
    workspace_path: string;
    workspace_name: string;
    project_id: string;
    project_name: string;
    repo_id: string;
    repo_name: string;
    git_branch: string;
    git_commit: string;
}
export interface RequestMetaData {
    workspace_info: WorkspaceInfo;
    client_timestamp: number;
}
export interface FileIdentifier {
    file_path: string;
    absolute_path: string;
    file_name: string;
    file_extension: string;
    language_id: string;
    file_hash: string;
}
export interface FileSnapshot {
    content: string;
    content_hash: string;
    line_count: number;
    file_size: number;
    snapshot_timestamp: number;
    encoding: string;
    line_ending: string;
}
export interface FileChange {
    change_id: string;
    change_type: FileChangeType;
    timestamp: number;
    range: TextRange;
    old_text: string;
    new_text: string;
    reason: ChangeReason;
    source: string;
    cursor_position: Location;
    diff_stats: DiffStatistics;
}
export interface FileMetadata {
    created_at: number;
    last_modified: number;
    opened_at: number;
    closed_at: number;
    is_new_file: boolean;
    is_deleted: boolean;
    git_status: GitStatus;
    tags: Record<string, string>;
}
export interface FileHistory {
    file_identifier: FileIdentifier;
    initial_snapshot: FileSnapshot;
    changes: FileChange[];
    metadata: FileMetadata;
    reported: boolean;
}
export interface FileHistoryReq {
    meta_data: RequestMetaData;
    file_history: FileHistory[];
}
/**
 * CheckpointService 的最小接口定义
 * 只包含文件历史追踪需要的方法，避免引入完整的 agent-craft 依赖
 */
export interface CheckpointServiceLike {
    getAllVersions?(conversationId: string): any[];
    getVersionService?(): any;
    getVersionServiceByConversationId?(conversationId: string): any;
}
/**
 * HistoryService 的最小接口定义
 * 只包含文件历史追踪需要的方法，避免引入完整的 agent-craft 依赖
 */
export interface HistoryServiceLike {
    getMessagesPaginated?(conversationId: string, pageSize: number, lastRequestId?: string, options?: {
        includeUncompleted: boolean;
    }): Promise<{
        messages: any[];
        hasMore: boolean;
        lastRequestId?: string;
    }>;
    getConversation?(conversationId: string): Promise<any>;
}
/**
 * 对话消息接口
 * 包含文件历史追踪所需的服务引用
 */
export interface ConversationMessage {
    conversationId: string;
    checkpointService: CheckpointServiceLike;
    historyService: HistoryServiceLike;
}
