import { type Session } from '../../vendor/cbc-core/node/index.js';
import { AgentTaskManager } from '../agent-task/agent-task-protocol';
/** 单个活跃子代理对某文件的最近写入登记。 */
export interface ActiveSubagentFileWriter {
    /** 写入方子代理会话 ID（用于排除同一代理连续修改自己文件的场景）。 */
    writerSessionId: string;
    /** 写入方子代理可读名称（优先 teammate 名，回退 taskName / agentName / taskId）。 */
    agentName: string;
    /** 写入方后台任务 ID（供主助手或协作方直接传给 TaskStop）。 */
    taskId: string;
    /** 最近一次写入时间戳（毫秒）。 */
    updatedAt: number;
}
/** 记录一次运行中子代理的文件写入，供同会话其他代理检测并发双写。 */
export declare function recordActiveSubagentFileWrite(session: Session | undefined, filePath: string): void;
/**
 * 检查当前写入是否与同一会话内仍在运行的其他子代理撞车。
 * 撞车时返回附带 `task_id` 的非阻塞告警文案；无撞车或对方已结束则返回 `undefined`。
 */
export declare function buildConcurrentSubagentWriteWarning(session: Session | undefined, filePath: string, agentTaskManager?: AgentTaskManager): string | undefined;
/** 仅供单测清理进程内状态。 */
export declare function clearActiveSubagentFileWritesForTests(): void;
