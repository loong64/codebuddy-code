import { type Checkpoint } from '../../workspace/cbc-checkpoint/lib/node/index.js';
import { type AgentInputItem, type FileHistorySnapshotItem } from '../../vendor/cbc-shared/node/index.js';
export declare abstract class CheckpointUtils {
    private static readonly editTools;
    static convertSnapshotToCheckpoint(snapshot: FileHistorySnapshotItem, cwd?: string): Checkpoint;
    /**
     * 默认为每个锚点产出完整的快照表与文件统计。
     * - `fileDetails: false`：只产出 id / 父子关系 / 时间 / 标签等索引字段（列表场景）。
     * - `detailMessageId`：只为该锚点产出快照表与文件统计，其余锚点仅输出索引（读取/回退单个检查点）。
     */
    static getRewindableCheckpoints(activeHistory: AgentInputItem[], cwd?: string, options?: {
        fileDetails?: boolean;
        detailMessageId?: string;
    }): Checkpoint[];
    private static buildCheckpointFromUserMessage;
}
