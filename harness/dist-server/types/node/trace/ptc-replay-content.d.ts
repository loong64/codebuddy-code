import { type Session } from '../../vendor/cbc-core/node/index.js';
import type { PtcReplayContent } from '../../vendor/cbc-shared/node/index.js';
import { type SensitiveUserInputReview as Review } from '../sensitive-content/sensitive-content-protocol';
/** 完整有界内容先确认安全，再缩小/外置。禁止截断后绕过检测、禁止明文 fallback。 */
export declare function protectPtcReplayContent(session: Session, callId: string, requestId: string, value: unknown, input: boolean, review?: Review): Promise<PtcReplayContent>;
