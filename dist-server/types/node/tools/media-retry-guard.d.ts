import { type Session } from '../../vendor/cbc-core/node/index.js';
/** 端上预检发现、模型改参数即可重试的错误；不应触发本轮熔断。 */
export declare class MediaInputError extends Error {
    constructor(message: string);
}
/** 记录一次生成失败；失败的调用自己不会走到这里之外的提交路径 */
export declare function armMediaFailure(session: Session | undefined, detail: string, turnId?: string | undefined): void;
/**
 * 同一条用户消息已经失败过时返回拒绝原因；换了新消息或用户给出了新作答则清掉旧记录。
 * 返回的文案让 agent 把失败告诉用户，且不要在本轮继续调用。
 */
export declare function blockedByMediaFailure(session: Session | undefined, turnId?: string | undefined): string | undefined;
/** 失败是否值得锁住本轮：参数类错误可以按提示改完再调，用户主动取消不算 */
export declare function shouldArmMediaFailure(error: unknown, cancelled: boolean): boolean;
