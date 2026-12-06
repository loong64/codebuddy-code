import type { PtcReplayContentRef } from '../../vendor/cbc-shared/node/index.js';
/** 标准结果存储的同会话引用能力。所有读写都服从当前注入文件系统。 */
export declare function saveToolReplayContent(transcript: string, text: string): Promise<PtcReplayContentRef>;
export declare function readToolReplayContent(transcript: string, ref: PtcReplayContentRef, maxBytes: number): Promise<string>;
