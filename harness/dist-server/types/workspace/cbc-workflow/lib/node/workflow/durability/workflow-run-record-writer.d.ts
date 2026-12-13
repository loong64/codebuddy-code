/**
 * WorkflowRecordWriterImpl —— 把 wf_<runId>.json 主记录原子落盘到
 * `~/.codebuddy/projects/<projectId>/<sessionId>/workflows/wf_<runId>.json`。
 *
 * 单一职责:tmp + rename 的原子写,失败只 warn 不抛(IO 抖动不应炸 workflow run)。
 *
 * 不变量:
 * - 同一 runId 多次调用 write() 安全(每次完整覆盖上次内容);Runner 在 starting/finished
 *   各调一次,UI 看到 status=running 也能基于 wf_<runId>.json 渲染。
 * - 父目录权限 0700,文件权限 0600,与 journal/script 快照一致。
 * - tmp 文件名带 PID + 计数器,避免同进程并发写互相覆盖中间产物。
 *
 * 不负责:
 * - 序列化字段裁剪(由 Runner 决定哪些字段进 record)
 * - 读旧 record(本批暂未实现 readBack;后续做 cross-process getRunDetail 时再加)
 */
import { Logger } from '../../../../../telemetry/lib/common/index.js';
import type { WorkflowRecordWriter, WorkflowRunRecord } from '../workflow-protocol.js';
export declare class WorkflowRecordWriterImpl implements WorkflowRecordWriter {
    protected readonly logger: Logger;
    /** 进程内 tmp 计数,避免同 runId 短时间内并发写撞文件名 */
    private tmpCounter;
    write(sessionId: string, record: WorkflowRunRecord): Promise<void>;
}
