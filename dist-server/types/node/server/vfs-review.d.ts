import { type VfsSettleInputEntry, type VfsSettleReviewSummary } from '../security-review/vfs-settle-review/service';
import type { QueryOptions } from './types';
export declare function sanitizeEntries(raw: unknown, cleanup?: boolean): VfsSettleInputEntry[];
/** 轮末无状态安全审查：不激活或恢复持久会话、不发起用户轮次、不触碰对话历史。 */
export declare function reviewVfsSettle(sessionId: string, request: Record<string, unknown>, options?: QueryOptions): Promise<VfsSettleReviewSummary>;
