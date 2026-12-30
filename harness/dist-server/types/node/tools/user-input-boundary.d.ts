import type { Session } from '../../vendor/cbc-core/node/index.js';
/** 标记用户在本轮给出了新的输入（如回答提问卡或结构化表单）。 */
export declare function markUserInputReceived(session: Session | undefined): void;
/** 当前用户输入版本；每次用户作答递增。 */
export declare function userInputRevision(session: Session | undefined): number;
