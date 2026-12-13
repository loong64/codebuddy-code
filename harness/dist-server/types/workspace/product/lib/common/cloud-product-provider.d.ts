import { Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { CloudProductManager, MergeStrategy, ProductConfiguration, ProductProvider, ProductProviderContext } from './product-protocol.js';
import type { Agent } from './types/index.js';
/** 本轮不请求 /v3/config 的原因；新增分支时必须先判定它是否属于「终态」（见 skip()）。 */
type RemoteConfigSkipReason = 'config-disabled' | 'env-disabled' | 'endpoint-not-ready';
/**
 * 从云端配置接口获取产品配置。
 */
export declare class CloudProductProvider implements ProductProvider {
    priority: number;
    private cachedMergeStrategy;
    /** 获取用于缓存键的合并策略 */
    getCachedMergeStrategy(): MergeStrategy;
    protected readonly restOperations: RestOperations;
    protected readonly logger: Logger;
    protected readonly cloudProductManager: CloudProductManager;
    /** Process-wide duplicate suppression for consecutive skip reasons. */
    protected lastSkipReason?: string;
    /** Consecutive skips carrying {@link lastSkipReason}; drives the log schedule. */
    protected consecutiveSkips: number;
    protected init(): void;
    /**
     * 记录一次「本轮没去拉云端配置」并返回空配置。
     *
     * 本类是「是否请求 /v3/config」的唯一裁决点，跳过分支无日志会让现场无法区分
     * 「没去拉」与「拉失败」（#58031 因此被误判为模型未上线）。
     *
     * level：warn=非预期状态值得排查，info=按配置有意禁用，避免污染告警。
     *
     * 只打「同因首次」是不够的（#129839）：启动期竞态下第 1 轮因登录态未就绪判
     * config-disabled，第 2 轮补拉**同因再跳一次**却被整条吃掉，现场只看得到一行，
     * 误以为补拉已生效，实际 /model 一直是打包内置旧清单。改为按 1/2/4/8… 的次数
     * 打点并带上连续计数：既保留原有的抗刷屏意图（`provide()` 每轮都跑，历史上无
     * 条件 info 影响过流水线，见 9c1d1e55df0），又让「连续跳过」这一状态始终可见，
     * 且行数是 O(log n) 有界的。现场日志不采集 debug，所以不能降级为 debug。
     *
     * 终态判定（#180878）：除「凭据不可用导致的 `config-disabled`」外，跳过原因都表示远端
     * 配置在本进程内不会再变，冷启动握手（`waitRemoteConfigurationSettled`）据此提前放行。
     * 凭据不可用会随登录翻转（登录后补一轮 sync 才带云端目录），不能算终态；该情形由
     * CloudPreProductProvider 显式声明 `await-login`，未声明时也按非终态处理——漏标只会
     * 让握手多等 2s，不会在登录前答内置目录。
     *
     * `endpoint-not-ready` 仍是终态：Client(5000)/Settings(6000)/Custom(7000) 都已跑过，
     * 握手窗口内不会有新的 endpoint 来源补上，继续等也只是白等。
     */
    protected skip(ctx: ProductProviderContext, reason: RemoteConfigSkipReason, level: 'warn' | 'info'): ProductConfiguration;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
    /** Apply the same cloud configuration rules to an explicitly supplied host snapshot. */
    resolveConfiguration(current: ProductConfiguration, cloudConfig: ProductConfiguration): ProductConfiguration;
    protected omitExcludedFields(config: ProductConfiguration): ProductConfiguration;
    /**
     * 按 name 对 agents 做 SmartMerge：
     * - 远端有、本地也有 → 以本地为基底，本地缺失的字段从云端补充，models 强制使用远端的
     * - 远端有、本地没有 → 追加
     * - 本地有、远端没有 → 保留
     */
    protected smartMergeAgents(localAgents: Agent[], remoteAgents: Agent[]): Agent[];
}
export {};
