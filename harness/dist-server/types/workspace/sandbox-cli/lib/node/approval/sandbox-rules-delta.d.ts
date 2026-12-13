import type { SandboxCenterClient } from '../center/sandbox-center-client.js';
import { type SandboxRulesDelta } from '../policy/rules/sandbox-rules-delta.js';
import type { SandboxRuleSyncService } from './sandbox-rule-sync-service.js';
export interface SandboxRulesDeltaPolicy {
    isRelaxed(): boolean;
    /** 要求重新读取配置时由提供方处理；规则更新器不持有配置缓存。 */
    refreshRules(reloadConfiguration: boolean): Promise<unknown>;
    invalidateConfiguration(): void;
}
export declare abstract class SandboxRulesDeltaApplier {
    protected abstract readonly logger: {
        info?(message: string): void;
    };
    protected abstract readonly sandboxCenterClient?: SandboxCenterClient;
    protected abstract readonly sandboxRuleSyncService?: Pick<SandboxRuleSyncService, 'hasFileDirectoryApprovals' | 'expandSecurityCenterPath' | 'syncNetworkStrictMode' | 'syncAdvancedInterception' | 'syncRecyclebinEnabled' | 'syncHttpIntercept'>;
    protected abstract isValidDirectory(dirPath: string): boolean;
    protected applyRuleChanges(sessionId: string, delta: SandboxRulesDelta, policy: SandboxRulesDeltaPolicy): Promise<void>;
    private syncCenterNetworkDelta;
    private syncCenterFileDelta;
    /** 程序黑名单在宽松策略下仍生效（多 session family 广播已随 revert 收敛为单实例同步）。 */
    private _applyProgramRulesDelta;
}
