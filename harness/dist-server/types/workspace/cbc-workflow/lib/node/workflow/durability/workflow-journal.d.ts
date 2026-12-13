/**
 * WorkflowJournal 实现 —— append-only jsonl,落盘到
 * `~/.codebuddy/projects/<projectId>/<sessionId>/subagents/workflows/wf_<runId>/journal.jsonl`
 * (P0 后对齐 CC v2.1.x 目录契约)。
 *
 * 单一职责:per-run jsonl 写入器 + 读旧 run 重放。
 *
 * 不变量:
 * - 所有 record() 是 fire-and-forget(立刻入队列,异步 fsync)。
 * - 队列内顺序写,避免不同 entry 交错。
 * - close() 等队列空。
 * - 读 journal 时 ENOENT 当成"没旧记录"返回 undefined;其它 IO 错往上抛。
 *
 * 不负责:resume 流程(那是 Execution 的事)。
 */
import { Logger } from '../../../../../telemetry/lib/common/index.js';
import type { WorkflowJournal, WorkflowJournalFactory, WorkflowJournalSnapshot } from '../workflow-protocol.js';
export declare class FileJournalFactory implements WorkflowJournalFactory {
    protected readonly logger: Logger;
    create(sessionId: string, runId: string): Promise<WorkflowJournal>;
    load(sessionId: string, runId: string): Promise<WorkflowJournalSnapshot | undefined>;
    private tryReadFile;
}
