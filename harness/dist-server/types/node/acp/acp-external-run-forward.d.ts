import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type AcpBroadcastService } from './acp-protocol';
/** 频道、定时任务、后台作业都不经过 ACP prompt。 */
export declare function ensureExternalTurnAcpStream(session: Session): void;
export declare function attachExternalTurnAcpStream(session: Session, broadcast: AcpBroadcastService, requestId: string): (() => void) | undefined;
