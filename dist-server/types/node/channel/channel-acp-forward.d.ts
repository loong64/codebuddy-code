/**
 * Push channel-injected user turns onto open ACP connections (Web UI).
 *
 * WeCom / WeChat wake the agent via agentService.run, not ACP prompt.
 * Without this, the Web UI only sees the sender after session/load replay.
 */
import { type Session } from '../../vendor/cbc-core/node/index.js';
/** Show the inbound channel bubble on Web UI immediately (queued or running). */
export declare function broadcastChannelUserMessageToAcp(session: Session, channelTag: string): void;
/** Attach assistant streaming for a channel-injected run. */
export declare function ensureChannelTurnAcpStream(session: Session): void;
