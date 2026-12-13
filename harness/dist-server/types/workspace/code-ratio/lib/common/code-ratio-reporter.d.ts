import { Logger } from '@celljs/core';
import { ProductManager } from '../../../product/lib/common/index.js';
import { EventService, GenMethod } from '../../../telemetry/lib/common/index.js';
import { CodeRatioFileReader, CodeRatioReporter, ObserveCommitInput, RecordAIChangeInput, RecordAIChangeResult } from './code-ratio-protocol.js';
/**
 * 入库率统一采集入口的实现。
 *
 * 设计原则：
 *
 *   1. **零开销关闭**：`isCodeAdoptionRateEnabled()` 为 false 时，所有入口
 *      首检直接 return，不读文件、不生成 diff、不上报。
 *   2. **绝不打扰主流程**：所有外部调用（fileReader / EventService）
 *      都被 try/catch 包住，失败只记 logger 并返回 reported=false。
 *   3. **类型对齐对外协议**：通过 `@genie/telemetry` 的 `buildCodeChangeEvent`
 *      统一组装 telemetry payload + `genCodeDesc`，避免业务侧拼协议 JSON。
 *
 * T16/S6 之后，归因路径完全靠 `code_change_event.codeDiff` + `commit_observed.addedLines`：
 * 端侧不再写任何 ai_edit_log_entry / ai_edit_log_batch，本类相应移除了 journal 入口。
 */
export declare class CodeRatioReporterImpl implements CodeRatioReporter {
    protected readonly productManager: ProductManager;
    protected readonly eventService: EventService;
    protected readonly logger: Logger;
    protected readonly fileReader?: CodeRatioFileReader;
    /** unified diff 截断阈值；后续可由远端配置覆盖（T7+） */
    protected readonly maxDiffBytes: number;
    /**
     * 已上报过的 commit 去重集合，key = `${repoUrl}::${commitId}`。
     *
     * 背景：fusion 原生宿主（Xcode/VS/JetBrains）下，同一个 commit 会经【两条路径】
     * 各调一次 {@link observeCommit}：
     *   1) native `$acceptDidCommit` 在 fusion 里的 direct 兜底上报；
     *   2) `MainThreadVscodeGitService.fireDidCommit` → vscode.git `onDidCommit`
     *      → plugin-core `GitCommitWatcher` 的上报。
     * 这两条路径各自维护进程内去重 Set，互不知晓，导致 `commit_observed` 被重复上报。
     * 由于所有路径（含 svn `SvnCommitWatcher`、observeCommit 命令）最终都汇聚到本
     * 单例的 {@link observeCommit}，这里在统一出口按 (repoUrl, commitId) 收敛：
     * 先到先报、后到的 skip，彻底消除多路径重复。
     */
    private readonly recentlyObservedCommits;
    /** {@link recentlyObservedCommits} 的 LRU 上限，超出后淘汰最早的 key，避免无限增长。 */
    private static readonly MAX_OBSERVED_COMMIT_CACHE;
    protected init(): void;
    /**
     * 打印当前 isCodeAdoptionRateEnabled 判断使用到的全部字段。
     *
     * 仅日志用，不做任何业务判断。便于 SaaS 等部署场景下排查"为什么 /report
     * 没有 code_change_event"——直接看 deploymentType 和 codeAdoptionRateFeature
     * 即可定位是部署层关闭还是特性开关关闭。
     */
    private logFeatureGateState;
    recordAIChange(input: RecordAIChangeInput): Promise<RecordAIChangeResult>;
    observeCommit(input: ObserveCommitInput): Promise<void>;
    /** 维持 {@link recentlyObservedCommits} 在 LRU 上限内，淘汰最早插入的 key。 */
    private trimObservedCommitCache;
}
export { GenMethod };
