/**
 * Internal File Changes Controller
 *
 * 提供 checkpoint 相关的文件变更操作，供 Web UI 内部消费。
 *
 * 端点：
 *   - POST /internal/file-changes/diff         → 获取文件 diff（oldText vs newText）
 *   - POST /internal/file-changes/checkpoints  → 列出可回退的 checkpoint
 *   - POST /internal/file-changes/revert       → 撤回文件变更
 */
import { Logger } from '../../../../telemetry/lib/common/index.js';
import { type RevertScope } from './checkpoint-protocol.js';
interface DiffRequest {
    path: string;
}
interface RevertRequest {
    paths?: string[];
    checkpointId?: string;
    scope?: RevertScope;
    /** 调用方正在展示的会话；缺省按本进程 current/live session 解析（保持既有行为）。 */
    sessionId?: string;
}
interface CheckpointsRequest {
    /** 同上：Web UI 传自己正在看的 sessionId，避免解析到别的会话。 */
    sessionId?: string;
}
export declare class FileChangesController {
    protected readonly logger: Logger;
    diff(body: DiffRequest): Promise<void>;
    checkpoints(body?: CheckpointsRequest): Promise<void>;
    revert(body: RevertRequest): Promise<void>;
    /** 获取当前活跃 session */
    private resolveSession;
}
export {};
