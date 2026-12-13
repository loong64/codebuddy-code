/**
 * WorkflowCacheKeyHasherImpl —— 链式 sha256 cache key。
 *
 * 单一职责:把 (prevKey, spec) → 下一条 key。
 *
 * 实现细节:
 * - 序列化用稳定 JSON(键排序),只取白名单字段。
 * - prefix 'v2:' 是版本号,改算法时升 v3。
 * - schema 走 JSON.stringify,但键排序后再 hash;label/phase/stallMs 等显式排除。
 */
import type { WorkflowCacheKeyHasher, WorkflowSubagentSpec } from '../workflow-protocol.js';
export declare class WorkflowCacheKeyHasherImpl implements WorkflowCacheKeyHasher {
    next(prevKey: string, spec: WorkflowSubagentSpec): string;
    private pickKeyFields;
}
