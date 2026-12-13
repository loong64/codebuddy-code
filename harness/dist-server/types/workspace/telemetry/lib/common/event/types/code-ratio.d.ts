/**
 * AI 代码入库率（Code Adoption Rate）相关事件类型与 payload builder。
 *
 * 本文件实现对外协议 v1.0 的 TypeScript 端契约（详见
 * https://iwiki.woa.com/p/4019864617）：
 *
 *   - reportScope=change  -> detailType=codeDiff  -> Events.CodeChangeEvent
 *   - reportScope=commit  -> detailType=lineStats -> 由后端归因聚合器组装
 *
 * 端侧只直接产出 codeDiff（change）行；commit 行的 lineStats 协议对象在后端
 * 拼装，端侧只上报 commit_observed 原材料事件。Journal 批量上报则承担 AI
 * 编辑日志原材料的传输。
 *
 * Builder 函数封装了协议字段的一致性约束（如 reportScope/detailType 一一对应、
 * scope=change 时 commitId 必须为空、scope=commit 时 commitId 必填等），调用方
 * 不应直接拼裸 JSON。
 *
 * 参考：
 *   - 实施方案 https://iwiki.woa.com/p/4020266859
 *   - 任务拆分 https://iwiki.woa.com/p/4020267027 (T2)
 */
/** 协议版本号，当前固定 v1.0。 */
export declare const CODE_ADOPTION_RATE_PROTOCOL_VERSION: '1.0';
/** 上报时机。 */
export declare enum ReportScope {
    Change = "change",
    Commit = "commit"
}
/** 归因形态，与 ReportScope 一一对应。 */
export declare enum DetailType {
    CodeDiff = "codeDiff",
    LineStats = "lineStats"
}
/** AI 代码生成方式（v1.0 封闭枚举）。 */
export declare enum GenMethod {
    /** 行内补全（Tab 接受的 ghost text） */
    CodeCompletion = "codeCompletion",
    /** 行内对话编辑（右键 / Cmd+I） */
    InlineChat = "inlineChat",
    /** 对话面板代码块由用户 Apply */
    ChatApply = "chatApply",
    /** 智能体自主调用工具改动文件 */
    AgentEdit = "agentEdit",
    /** 编辑器 Code Action 快速修复 / 重构 */
    CodeAction = "codeAction"
}
/** 文件变更类型（codeDiff payload 中使用）。 */
export declare enum ChangeType {
    Create = "create",
    Modify = "modify",
    Delete = "delete"
}
/** v1.0 增量支持 git / svn。 */
export type VcsType = 'git' | 'svn';
/** unified diff 是 v1.0 仅支持的格式。 */
export type DiffFormat = 'unified';
/**
 * 仓库上下文（对外协议 repository 字段）。
 *
 * - scope=change 时 commitId / committedAt 必须留空。
 * - scope=commit 时 commitId（40 位 git hash）/ committedAt（ISO 8601 带时区）必填。
 */
export interface RepositoryContext {
    vcsType: VcsType;
    repoUrl: string;
    repoBranch: string;
    /** 仅 scope=commit 时填写 */
    commitId?: string;
    /** 仅 scope=commit 时填写，ISO 8601 带时区 */
    committedAt?: string;
}
/** codeDiff.payload.changes[] 中的单条文件变更。 */
export interface CodeDiffChange {
    /** 仓库相对路径，POSIX 风格 */
    filePath: string;
    changeType: ChangeType;
    /** 标准 unified diff 文本 */
    codeDiff: string;
}
/** codeDiff payload。 */
export interface CodeDiffPayload {
    diffFormat: DiffFormat;
    changes: CodeDiffChange[];
}
/** lineStats.payload.summary（commit 行专用）。 */
export interface LineStatsSummary {
    /** 本次 commit 新增的代码总行数（git diff 新增行） */
    totalCodeLines: number;
    /** genRatio=100 的行数 */
    fullGeneratedCodeLines: number;
    /** 0 < genRatio < 100 的行数 */
    partialGeneratedCodeLines: number;
    /** AI 新增的行数 */
    aiAddedLines: number;
    /** AI 删除的行数 */
    aiDeletedLines: number;
}
/** lineStats.payload.files[].codeLines[] 中的单行/区间归因记录。 */
export interface LineStatsCodeLine {
    /** 单行定位（1-based）；与 lineRange 二选一 */
    lineLocation?: number;
    /** 区间定位（含端点）；与 lineLocation 二选一 */
    lineRange?: {
        from: number;
        to: number;
    };
    /** AI 贡献百分比（0–100 整数） */
    genRatio: number;
    genMethod: GenMethod;
}
/** lineStats.payload.files[]。 */
export interface LineStatsFile {
    fileName: string;
    codeLines: LineStatsCodeLine[];
}
/** lineStats payload。 */
export interface LineStatsPayload {
    summary: LineStatsSummary;
    files: LineStatsFile[];
}
/**
 * 协议 detail 元素的判别联合类型，detailType 决定 payload 形态。
 * 对外协议规定 detail 数组长度恒为 1。
 */
export type ProtocolDetail = {
    detailType: DetailType.CodeDiff;
    payload: CodeDiffPayload;
} | {
    detailType: DetailType.LineStats;
    payload: LineStatsPayload;
};
/**
 * 对外协议根对象 GenCodeDesc，写入 ClickHouse 的 `gen_code_desc` 列。
 * scope/detailType 一一对应：change/codeDiff、commit/lineStats。
 */
export type GenCodeDesc = {
    protocolVersion: typeof CODE_ADOPTION_RATE_PROTOCOL_VERSION;
    reportScope: ReportScope.Change;
    repository: RepositoryContext;
    detail: [{
        detailType: DetailType.CodeDiff;
        payload: CodeDiffPayload;
    }];
} | {
    protocolVersion: typeof CODE_ADOPTION_RATE_PROTOCOL_VERSION;
    reportScope: ReportScope.Commit;
    repository: RepositoryContext;
    detail: [{
        detailType: DetailType.LineStats;
        payload: LineStatsPayload;
    }];
};
/**
 * AI 代码 source 枚举，描述端侧采集到的 AI 写入入口。
 *
 * 与对外协议 GenMethod 不同，source 更细，便于内部诊断与 reject 路径处理；
 * 由 buildGenCodeDesc 之前的 mapping 函数（T3 实现）映射到 GenMethod。
 */
export declare enum CodeChangeSource {
    Completion = "completion",
    Nes = "nes",
    Edit = "edit",
    Apply = "apply",
    Agent = "agent",
    CodeAction = "codeAction"
}
/** AI 接受/拒绝路径标记，reject 不进入有效入库率统计。 */
export type CodeChangeAction = '' | 'reject';
/**
 * Events.CodeChangeEvent 的 payload。
 *
 * gen_code_desc 字段是序列化后的协议 JSON 字符串，由 buildCodeChangeEvent
 * 自动用 toGenCodeDescJson 完成序列化，避免业务侧手写。
 */
export interface CodeChangeEventTelemetry {
    /** 协议版本，固定 '1.0' */
    protocolVersion: typeof CODE_ADOPTION_RATE_PROTOCOL_VERSION;
    /** 客户端 source 枚举（细粒度） */
    source: CodeChangeSource;
    /** 接受路径为 ''；reject 路径为 'reject'（不进入有效入库率） */
    action: CodeChangeAction;
    /** 关联工具调用 ID，便于和 craft 等链路对齐 */
    toolCallId?: string;
    /** 工具名（agent 写入时为 writeToFile / replaceInFile 等） */
    toolName?: string;
    /** 仓库相对路径（POSIX 风格），与 gen_code_desc 内 changes[].filePath 一致 */
    filePath: string;
    /** 文件变更类型，与 gen_code_desc 内 changes[].changeType 一致 */
    changeType: ChangeType;
    /** 仓库远端 URL */
    repoUrl: string;
    /** 当前分支名 */
    repoBranch: string;
    /** 净新增行数（用于聚合） */
    lineCount: number;
    /** 净新增字符数（用于聚合） */
    characterCount: number;
    /** 是否被截断（diff 超过 maxDiffSize 时为 true） */
    codeDiffTruncated: boolean;
    /** 完整 codeDiff 内容（unified format），可能被截断；当 uploadCodeDiff 关闭时为空字符串 */
    codeDiff: string;
    /** 序列化后的对外协议 JSON 字符串，落库到 ClickHouse 的 gen_code_desc 列 */
    genCodeDesc: string;
    /** 关联会话 ID */
    conversationId?: string;
    /** 模型 ID */
    modelId?: string;
    /** 模型名称 */
    modelName?: string;
    /** trace ID，用于跨事件关联 */
    traceId?: string;
}
/** commit_observed 中单文件 diff 信息。 */
export interface CommitDiffFile {
    /** 仓库相对路径（POSIX） */
    filePath: string;
    changeType: ChangeType;
    /** 新增行（行号 + 文本） */
    addedLines: Array<{
        lineNo: number;
        text: string;
    }>;
    /** 删除行（行号 + 文本），仅做诊断，不进入 totalCodeLines 分母 */
    deletedLines?: Array<{
        lineNo: number;
        text: string;
    }>;
}
/**
 * Events.CommitObserved 的 payload。
 *
 * 端侧仅上报原材料；后端 code-change-aggregator 用本事件 + ai_edit_log 中间
 * 表生成最终 lineStats 协议 JSON 写入 ClickHouse。
 */
export interface CommitObservedTelemetry {
    /** VCS 类型；旧客户端缺省按 git 处理 */
    vcsType?: VcsType;
    /** git 为 40 位 commit hash，svn 为十进制 revision */
    commitId: string;
    /** ISO 8601 带时区 */
    committedAt: string;
    repoUrl: string;
    repoBranch: string;
    /** 仓库稳定 ID */
    repoFirstCommit?: string;
    /** 本次 commit 的文件级 diff */
    files: CommitDiffFile[];
    /** trace ID（可选） */
    traceId?: string;
}
/**
 * 构造 reportScope=change / detailType=codeDiff 的协议对象。
 *
 * 调用方传入 repo 信息和 changes 数组，builder 会：
 * 1) 自动锁定 protocolVersion = '1.0'；
 * 2) scope=change 下强制清空 commitId / committedAt；
 * 3) detailType 固定为 codeDiff，diffFormat 固定为 unified；
 * 4) detail 数组长度恒为 1。
 */
export declare function buildChangeGenCodeDesc(args: {
    repository: Omit<RepositoryContext, 'commitId' | 'committedAt'>;
    changes: CodeDiffChange[];
}): GenCodeDesc;
/**
 * 构造 reportScope=commit / detailType=lineStats 的协议对象。
 *
 * 一般供后端聚合器使用，端侧不会直接调用；保留在端侧仅为了端到端测试和契约校验。
 *
 * 自动校验：
 * 1) commitId 必须符合 vcsType：git 为 40 位十六进制 hash；svn 为十进制 revision；
 * 2) committedAt 必须是 ISO 8601 带时区；
 * 3) summary 数值字段必须 ≥ 0，且 fullGeneratedCodeLines ≤ totalCodeLines。
 *
 * 校验失败抛出 Error，不返回半合法协议对象。
 */
export declare function buildCommitGenCodeDesc(args: {
    repository: RepositoryContext;
    summary: LineStatsSummary;
    files: LineStatsFile[];
}): GenCodeDesc;
/** 序列化协议对象为 ClickHouse `gen_code_desc` 列存储的 JSON 字符串。 */
export declare function toGenCodeDescJson(desc: GenCodeDesc): string;
/**
 * 端侧 source -> 对外协议 genMethod 的映射。
 * Agent 写入工具内部还有更细分（writeToFile/replaceInFile/...），但对外协议
 * 只暴露 5 类 genMethod，统一映射到 agentEdit。
 */
export declare function sourceToGenMethod(source: CodeChangeSource): GenMethod;
/**
 * 构造完整的 CodeChangeEventTelemetry payload。
 *
 * 调用方负责传入：oldContent/newContent 之外的所有元数据。本函数自动：
 * 1) 调用 buildChangeGenCodeDesc 构造协议对象；
 * 2) 序列化协议 JSON 注入 genCodeDesc 字段；
 * 3) protocolVersion 锁定为 '1.0'。
 *
 * 注：codeDiff 字符串和截断处理由 T3 的 ChangeDiffCollector 在调用前完成，
 * 本函数只负责"按协议组装"。
 */
export declare function buildCodeChangeEvent(args: {
    source: CodeChangeSource;
    action: CodeChangeAction;
    filePath: string;
    changeType: ChangeType;
    repoUrl: string;
    repoBranch: string;
    /** 完整 unified diff（可能已被 collector 截断） */
    codeDiff: string;
    /** 是否被截断 */
    codeDiffTruncated: boolean;
    lineCount: number;
    characterCount: number;
    toolCallId?: string;
    toolName?: string;
    conversationId?: string;
    modelId?: string;
    modelName?: string;
    traceId?: string;
    vcsType?: VcsType;
}): CodeChangeEventTelemetry;
/**
 * 构造 commit_observed payload。
 *
 * 自动校验：
 * 1) commitId 必须是 40 位十六进制；
 * 2) committedAt 必须是 ISO 8601 带时区。
 *
 * 校验失败抛出 Error。
 */
export declare function buildCommitObserved(args: {
    commitId: string;
    committedAt: string;
    repoUrl: string;
    repoBranch: string;
    repoFirstCommit?: string;
    files: CommitDiffFile[];
    traceId?: string;
    vcsType?: VcsType;
}): CommitObservedTelemetry;
export declare function isValidCommitId(vcsType: VcsType | undefined, commitId: string | undefined): commitId is string;
