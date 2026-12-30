export interface DataUsagePolicy {
    modelOptimizationEnabled: boolean;
}
export declare function setSessionDataUsagePolicy(session: object, policy: DataUsagePolicy | null | undefined): void;
export declare function getSessionDataUsagePolicy(session: object | undefined): DataUsagePolicy | undefined;
/** 给一次辅助调用捕获所属会话策略，仅在该异步链内继承，不污染并行普通对话。 */
export declare function runWithSessionDataUsagePolicy<T>(session: object | undefined, callback: () => T): T;
