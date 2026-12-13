export interface SecurityReviewMetrics {
    /** 模型返回的输入与输出 Token 合计；缺省表示用量未返回。 */
    totalTokens?: number;
    credit?: number;
    /** 宿主测量的审查耗时，不含人工审批等待时间。缺省表示未测量。 */
    durationMs?: number;
}
export declare function readSecurityReviewMetrics(review: Record<string, unknown>): SecurityReviewMetrics;
