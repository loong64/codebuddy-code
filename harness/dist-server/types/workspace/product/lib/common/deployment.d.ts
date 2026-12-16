/**
 * 专享版 / 私有化部署判定的 browser-safe 单一真源。
 *
 * 账号类型优先；私有化环境后端可能不下发账号类型，因此再以 networkEnvironment 兜底。
 * SaaS personal 即使遇到私有网络环境标记也不提升为专享版。
 */
export declare const PRIVATE_HOSTED_NETWORK_ENVIRONMENTS: ReadonlySet<string>;
export declare const EXCLUSIVE_ACCOUNT_TYPES: ReadonlySet<string>;
export interface DeploymentContext {
    accountType?: string;
    networkEnvironment?: string;
}
export declare function isPrivateHostedNetworkEnvironment(networkEnvironment: string | undefined): boolean;
export declare function isExclusiveDeployment(context: DeploymentContext): boolean;
