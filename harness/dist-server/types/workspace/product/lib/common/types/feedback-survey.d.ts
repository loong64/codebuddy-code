/**
 * 用户反馈调查配置
 *
 * 该配置用于控制反馈调查问卷的显示时机、频率和行为。
 * 调查问卷会在满足所有触发条件时，以一定概率显示给用户。
 */
export interface FeedbackSurveyConfiguration {
    /**
     * 是否禁用反馈调查功能
     *
     * 设置为 true 时，调查问卷将完全不会显示。
     *
     * @default false
     */
    disabled?: boolean;
    /**
     * 首次显示调查前需要的最小会话时长（毫秒）
     *
     * 用户需要在当前会话中至少使用该时长后，才有可能看到首次调查。
     * 这确保用户有足够的使用体验后再进行反馈。
     *
     * @default 600000 (10分钟)
     */
    minTimeBeforeFeedbackMs?: number;
    /**
     * 全局显示间隔（毫秒）
     *
     * 跨所有会话，两次调查显示之间必须间隔的最小时长。
     * 即使用户开启了新的会话，也需要满足该全局冷却时间。
     *
     * @default 100000000 (~27.8小时)
     */
    minTimeBetweenGlobalFeedbackMs?: number;
    /**
     * 首次显示调查前需要的最小用户回合数
     *
     * 用户需要在当前会话中至少提交该数量的消息后，才有可能看到首次调查。
     * 一个"回合"指用户的一次输入提交。
     *
     * @default 5
     */
    minUserTurnsBeforeFeedback?: number;
    /**
     * 会话内两次调查显示之间需要的最小用户回合数
     *
     * 在同一会话中，如果已经显示过调查，则需要用户再提交该数量的消息后，
     * 才有可能再次显示调查。
     *
     * @default 10
     */
    minUserTurnsBetweenFeedback?: number;
    /**
     * 感谢消息显示时长（毫秒）
     *
     * 用户提交反馈后，会显示感谢消息，该配置控制感谢消息的显示时长。
     * 超过该时长后，感谢消息会自动消失。
     *
     * @default 3000 (3秒)
     */
    hideThanksAfterMs?: number;
    /**
     * 允许显示调查的模型列表
     *
     * 只有当用户使用列表中的模型时，才会显示调查。
     * 使用 ["*"] 表示允许所有模型。
     * 可以指定具体的模型 ID，如 ["deepseek-v3-0324"]
     *
     * @default ["*"]
     */
    onForModels?: string[];
    /**
     * 调查显示概率（0-1 之间的数值）
     *
     * 即使满足所有其他触发条件，也只有该概率会真正显示调查。
     * 例如：
     * - 0.005 表示 0.5% 的概率（约每 200 次满足条件时显示 1 次）
     * - 0.01 表示 1% 的概率
     * - 1 表示 100% 必定显示（不推荐）
     *
     * @default 0.005 (0.5%)
     */
    probability?: number;
}
/**
 * 默认的反馈调查配置
 */
export declare const DEFAULT_FEEDBACK_SURVEY_CONFIG: Required<FeedbackSurveyConfiguration>;
/**
 * 测试配置，增大概率弹出调查问卷。
 * 仅用于测试环境，生产环境请勿使用。
 */
