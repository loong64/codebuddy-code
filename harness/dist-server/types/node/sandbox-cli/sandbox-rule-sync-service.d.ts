import { Logger } from '@celljs/core';
import { type FilePolicyRule } from '../../workspace/sandbox-cli/lib/common/file-policy.js';
import { type SandboxRuleProfile, type SandboxRuleSyncConfig, SandboxRuleSyncEngine, type SandboxRuleSyncResult, type SandboxRuleSyncScope, type SandboxRuleSyncService as SharedSandboxRuleSyncService } from '../../workspace/sandbox-cli/lib/node/approval/sandbox-rule-sync-service.js';
import { type BashSandboxManager as IBashSandboxManager } from '../bash-sandbox/bash-sandbox-protocol';
import { type SandboxCenterIpcClient as ISandboxCenterIpcClient } from '../sensitive-content/sandbox-center-ipc-client-protocol';
import { type ISandboxCLILifecycle } from './sandbox-cli-lifecycle-protocol';
import { type SandboxTurnConfig as ISandboxTurnConfig } from './sandbox-turn-config';
export { FileDirectoryApprovalError, type SandboxRuleSyncResult, type SandboxRuleSyncStatus, type SandboxFileDirectoryApprovalRequest } from '../../workspace/sandbox-cli/lib/node/approval/sandbox-rule-sync-service.js';
export { isWindowsAllowWriteNoBackupPath } from '../bash-sandbox/backup-policy';
export declare const SandboxRuleSyncService: unique symbol;
export interface SandboxRuleSyncService extends SharedSandboxRuleSyncService<string> {
    /** Reapply the active sandbox's persistent rules after a Harness permission change. */
    syncRulesOnPermissionModeChange(sessionId: string, context: string): Promise<void>;
    /** Restore the existing session policy for maintenance outside a query. */
    withSessionRuleContext<T>(sessionId: string, run: () => T): T;
    /** Windows PSEC 严格隔离激活且存在沙箱安全 PowerShell 时返回 true，用于禁用 BashTool。 */
    shouldDisableBashForWindowsPsec?(): boolean;
}
export declare class SandboxRuleSyncServiceImpl extends SandboxRuleSyncEngine<string> {
    protected readonly httpInterceptDefaults: import("../../workspace/sandbox-cli/lib/common/http-policy.js").HttpInterceptPolicyConfig;
    protected readonly logger: Logger;
    protected readonly bashSandboxManager?: IBashSandboxManager;
    protected readonly turnConfig: ISandboxTurnConfig;
    protected readonly lifecycle?: ISandboxCLILifecycle;
    protected readonly sandboxCenterClient?: ISandboxCenterIpcClient;
    private lastWindowsPsecBashDisabled;
    protected readRuleConfiguration(): Promise<SandboxRuleSyncConfig | undefined>;
    protected resolveRecyclebinEnabled(config: SandboxRuleSyncConfig): boolean;
    /**
     * Windows PSEC 严格模式禁用 Bash、仅保留 PowerShell（genie/genie#193480）。
     * 先短路非 Windows / 沙箱关闭 / 非 psec 后端，仅在命中 PSEC 时才惰性探测
     * 沙箱安全（非 Store）PowerShell，防止非 PSEC 路径触发同步进程探测或无 shell 死局。
     */
    shouldDisableBashForWindowsPsec(): boolean;
    protected getRuleContext(): string | undefined;
    /** The query Product of each session's last applied sync; reconnect and release run outside any query. */
    private readonly lastQueryProducts;
    syncRulesOnTurnStart(sessionId: string, context?: string, scope?: SandboxRuleSyncScope): Promise<SandboxRuleSyncResult>;
    syncRulesOnConfigRefresh(sessionId: string, context?: string, scope?: SandboxRuleSyncScope, skipUnchangedContext?: boolean): Promise<SandboxRuleSyncResult>;
    syncRulesOnPermissionModeChange(sessionId: string, context: string): Promise<void>;
    clearSessionAllowHttpHosts(sessionId: string): Promise<void>;
    /** Runs outside-query work as the session's last query: the managed policy follows its Product. */
    protected runSessionMaintenance<T>(sessionId: string, run: () => T): T;
    withSessionRuleContext<T>(sessionId: string, run: () => T): T;
    private recordQueryProduct;
    /**
     * Turn start and configuration refresh ask the shell environment policy once,
     * for the run's root session, and keep the managed runtime directories it
     * names in the session's scope. Without an answer the scope keeps the
     * directories it has; a new scope then reads this process's environment.
     */
    private withManagedRuntimeDirectories;
    private captureScope;
    protected getConfigDir(): string;
    protected getProjectHomeDir(): string;
    protected getWorkspacePath(): string;
    protected isWorkBuddyDesktop(): boolean;
    protected autoApproveUserCommandAsks(permissionMode?: string): boolean;
    protected resolveRuleProfile(permissionMode?: string): SandboxRuleProfile;
    protected getBrokeredShellRuntimeReadOnlyPaths(): string[];
    private buildProductProtectedRules;
    protected buildBaseFileRules(config: SandboxRuleSyncConfig, ruleProfile: SandboxRuleProfile, scope?: SandboxRuleSyncScope): FilePolicyRule[];
    private normalizeMacOSUnlinkPolicy;
    private buildFullAccessFileRules;
    /**
     * Linux：放行沙箱内读取/执行托管 Node/Python 运行时目录。
     *
     * Linux 上托管 node/python 以「包内受信目录 + 软链」交付：
     * `~/.workbuddy/binaries/<runtime>/versions/<v>/bin` 是指向包内
     * `/opt/<App>/resources/runtime/<runtime>/bin` 的软链。沙箱内核会按真实路径裁决，
     * 故同时下发软链路径与其 realpath（/opt 目标），确保 agent 能在沙箱里 spawn 运行时。
     *
     * 目录取自 `CODEBUDDY_SHELL_PREPEND_PATH`。宿主按托管运行时开关给出这组目录，
     * 这里不再按开关二次过滤。
     */
    private getLinuxManagedRuntimeReadOnlyRules;
}
