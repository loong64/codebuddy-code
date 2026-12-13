export type ThresholdLevel = 'emergency';
/**
 * Token 使用阈值配置
 * 支持全局阈值和针对特定模型的覆盖配置
 */
export interface TokenUsageThresholds {
    inputTokens?: {
        /** 警告 */
        warning?: number;
        /** 验证 */
        critical?: number;
        /** 紧急 */
        emergency?: number;
        /** Subagent 独立紧急阈值（优先于 emergency） */
        subAgentEmergency?: number;
        /** 自家 job 派发的 bg worker 会话独立紧急阈值（优先于 emergency；缺省 0.80，见 runner-factory） */
        bgJobWorkerEmergency?: number;
        /** 用户消息发送前预检压缩阈值（不配置则策略不激活） */
        preMessage?: number;
    };
    compact: Record<ThresholdLevel, number> & {
        /**
         * 针对特定模型的阈值覆盖
         * key: 模型 ID 的匹配模式（使用包含匹配，大小写不敏感）
         * value: 该模型的紧急阈值
         *
         * 匹配规则：如果模型 ID 包含配置的 key，则使用对应的阈值
         *
         * 示例：
         * - "deepseek": 0.5 → 匹配所有包含 "deepseek" 的模型
         *   - deepseek-v3-1 ✓
         *   - deepseek-v3-0324-lkeap ✓
         *   - deepseek-r1-0528-lkeap ✓
         *
         * - "deepseek-v3-0324": 0.45 → 只匹配包含完整 "deepseek-v3-0324" 的模型
         *   - deepseek-v3-0324 ✓
         *   - deepseek-v3-0324-lkeap ✓
         *   - deepseek-v3-1 ✗
         *
         * 注意：如果多个模式都匹配，将使用第一个匹配的配置（遍历顺序取决于对象键的顺序）
         */
        modelOverrides?: Record<string, number>;
    };
    summary: Record<ThresholdLevel, number>;
    request: Record<ThresholdLevel, number>;
    /**
     * isMaxTokenLimit 连续触发自动总结的最大次数
     * 达到此次数后将停止自动总结循环，提示用户检查上下文大小
     * 默认值: 10
     */
    maxConsecutiveTokenLimitSummary?: number;
}
