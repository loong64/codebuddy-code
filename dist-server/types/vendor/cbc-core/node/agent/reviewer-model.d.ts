import { type LanguageModel } from '@genie/product';
import type { Session } from '../session/session-protocol';
import type { ReviewerOneTimeRequest } from './reviewer-protocol';
/**
 * The model side reviewers prefer: the newest enabled DeepSeek Flash among
 * `models`, ties going to the lexically first id; `undefined` when there is none.
 */
export declare function selectDeepSeekFlashModel(models: readonly LanguageModel[]): LanguageModel | undefined;
/**
 * auto 审查的默认模型：主模型免费时用 hy4flash；其余情况保持原来的
 * DeepSeek Flash 选择，hy4flash 不可用时也一样回退到它。
 */
export declare function selectReviewerModel(models: readonly LanguageModel[], primaryIsFree?: boolean): LanguageModel | undefined;
/** 默认优先 hy4flash。只有显式指定 DeepSeek Flash 的请求跳过该优先级。 */
export declare function selectSecurityReviewerModel(models: readonly LanguageModel[], family?: ReviewerOneTimeRequest['defaultModelFamily']): LanguageModel | undefined;
/** DeepSeek Flash 的审查请求关闭思考。 */
export declare function isDeepSeekFlashModel(model: LanguageModel): boolean;
/** 标记审查请求走了内置 lite 回退：只有这类请求失败时，才允许重置用户的 Lite 配置。 */
export declare function markBuiltinLiteReview(session: Session): void;
export declare function isBuiltinLiteReview(session: Session): boolean;
//# sourceMappingURL=reviewer-model.d.ts.map