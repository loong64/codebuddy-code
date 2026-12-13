import { ChangeType, CodeChangeSource, CommitDiffFile, VcsType } from '../../../telemetry/lib/common/index.js';
/**
 * AI 代码入库率统一采集入口。
 *
 * 业务侧（completion / NES / Inline Chat / Chat Apply / Agent / agent-cli 等）
 * 在 AI 代码真正进入文件后调用本服务，由它统一完成：
 *
 *   1. 部署层 + 客户层能力开关判断（任一为否直接 return，零开销）；
 *   2. 二进制、空变更过滤，大 diff 截断；
 *   3. 用 oldContent / newContent 生成对外协议 v1.0 的 unified diff；
 *   4. 组装并上报 `Events.CodeChangeEvent`（telemetry 通道，最终落 ClickHouse 的 change/codeDiff 行）。
 *
 * 后端归因（T16）只消费 `code_change_event.codeDiff` + `commit_observed.addedLines`，
 * 不再需要端侧维护 ai_edit_log_entry / ai_edit_log_batch。
 *
 * 调用方约定：
 *   - 失败由 reporter 内部吞掉（只打日志），绝不抛给业务，避免影响 AI 写代码的主流程。
 *   - 入参允许只提供 newContent；oldContent 缺失时 reporter 会尝试用 fileReader 读取（工厂注入）。
 *
 * 参考：
 *   - 实施方案 https://iwiki.woa.com/p/4020266859
 *   - 任务拆分 https://iwiki.woa.com/p/4020267027 (T3)
 *   - T16 归因算法 https://iwiki.woa.com/p/4020543962
 */
export declare const CodeRatioReporter: unique symbol;
/**
 * 业务侧上报 AI 代码变更时的入参。
 *
 * - `oldContent` 可省略，未提供时 reporter 会尝试通过注入的 fileReader 读取
 *   accept 前的内容（CLI / 没有现成 before 缓存的场景）。
 * - `filePath` 必须是仓库相对路径（POSIX 风格）；reporter 不做相对路径换算，
 *   由调用方在已知仓库根目录下完成相对化。
 */
export interface RecordAIChangeInput {
    /** 端侧 source 枚举，细粒度，最终由 reporter 映射到对外协议 genMethod */
    source: CodeChangeSource;
    /** 仓库相对路径（POSIX 风格），不接受绝对路径 */
    filePath: string;
    /** 文件变更类型，与 oldContent / newContent 的语义保持一致 */
    changeType: ChangeType;
    /** VCS 类型；缺省为 git，SVN 仓库填 svn。 */
    vcsType?: VcsType;
    /** 仓库远端 URL（已脱敏，无 token / 无凭据） */
    repoUrl: string;
    /** 当前分支名 */
    repoBranch: string;
    /** AI 写入前的文件内容；缺省时 reporter 会用 fileReader 兜底读取 */
    oldContent?: string;
    /** AI 写入后的文件内容（必填） */
    newContent: string;
    /** 是否被用户拒绝；reject 路径会被 reporter 直接跳过，不上报 */
    rejected?: boolean;
    /** 关联工具调用 ID（agent / chat apply / inline chat 等可填） */
    toolCallId?: string;
    /** 工具名（agent: writeToFile / replaceInFile / deleteFiles 等） */
    toolName?: string;
    /** 关联会话 ID */
    conversationId?: string;
    /** 模型 ID */
    modelId?: string;
    /** 模型名称 */
    modelName?: string;
    /** trace ID，用于跨事件关联 */
    traceId?: string;
}
/**
 * commit observer 输入。watcher 端在监听到 git commit 后调用本入口上报。
 */
export interface ObserveCommitInput {
    /** VCS 类型；缺省为 git，SVN watcher 填 svn。 */
    vcsType?: VcsType;
    commitId: string;
    /** ISO 8601 带时区，对外协议要求 */
    committedAt: string;
    repoUrl: string;
    repoBranch: string;
    /** 仓库稳定 ID（git first commit SHA） */
    repoFirstCommit?: string;
    files: CommitDiffFile[];
    traceId?: string;
}
/**
 * 单次 recordAIChange 的处理结果。reporter 会吞掉异常，但仍通过返回值告诉业务
 * 是否真的上报，方便业务做行为漏斗 / 调试日志（不要求业务消费）。
 */
export interface RecordAIChangeResult {
    /** 是否触发了实际上报；false 表示被开关、过滤或异常拦下 */
    reported: boolean;
    /** 跳过原因；reported=true 时为 undefined */
    skipReason?: SkipReason;
}
export type SkipReason = 'feature-disabled' | 'binary-content' | 'empty-change' | 'invalid-input' | 'rejected' | 'internal-error';
/**
 * AI 代码入库率统一采集入口。
 */
export interface CodeRatioReporter {
    /**
     * AI 代码进入文件后立即调用，对应对外协议 `change/codeDiff` 行。
     *
     * 内部链路：
     *   feature-gate 判断 → 过滤 → unified diff 生成 → 组装 telemetry payload →
     *   上报 `Events.CodeChangeEvent`。
     *
     * 失败不抛错；业务可忽略返回值。
     */
    recordAIChange(input: RecordAIChangeInput): Promise<RecordAIChangeResult>;
    /**
     * commit 观察入口；T8 接入 git commit watcher 后由 watcher 调用。
     */
    observeCommit(input: ObserveCommitInput): Promise<void>;
}
/**
 * 端侧文件读取器抽象。允许在不依赖 vscode / fs 的前提下让 reporter 读 oldContent。
 * 业务能直接传 oldContent 时不会走到这里；只有 oldContent 缺失时 reporter
 * 才会调用 readFile。
 */
export declare const CodeRatioFileReader: unique symbol;
export interface CodeRatioFileReader {
    /**
     * 根据仓库相对路径读取当前文件内容；读失败返回 undefined（不抛错），
     * reporter 会按 invalid-input 跳过。
     */
    readFile(filePath: string): Promise<string | undefined>;
}
