import type { Logger } from '../../../../workspace/telemetry/lib/common/index.js';
import type { CompactionLifecycleEvent, Session } from '../session/session-protocol';
import { CompactType } from './context-protocol';
type CompactStatus = CompactionLifecycleEvent['data']['status'];
/** Publish one visible automatic compaction through the existing native event stream. */
export declare function createAutomaticCompactLifecycle(session: Session, compactionId: string, compactType: CompactType, logger: Logger): {
    start(): void;
    finish(status: Exclude<CompactStatus, 'in_progress'>): void;
};
export {};
