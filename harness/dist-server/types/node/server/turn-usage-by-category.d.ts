import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { TurnUsageSnapshot } from '../acp/turn-usage-snapshot';
import type { SessionEvent } from './types';
/** 实时形态：宿主据此驱动上下文环；不含落库形态的归属信息。 */
export declare function turnUsageSnapshotEvent(session: Session, runId: string, snapshot: TurnUsageSnapshot): SessionEvent;
