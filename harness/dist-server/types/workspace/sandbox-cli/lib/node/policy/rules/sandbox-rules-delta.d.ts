import type { HttpInterceptPolicyConfig } from '../../../common/http-policy.js';
/** 安全中心向活跃 sandbox session 广播的规则增量。 */
export interface SandboxRulesDelta {
    /** 规则顺序或动作变化时，从 settings 重新构建并全量下发当前规则。 */
    refresh?: boolean;
    network?: {
        added?: Array<{
            endpoint: string;
            type: 'no_access' | 'inherit_user';
        }>;
        removed?: Array<{
            endpoint: string;
        }>;
        maliciousDomainProtectionEnabled?: boolean;
    };
    file?: {
        added?: Array<{
            path: string;
            type: 'inherit_user' | 'no_access';
        }>;
        removed?: Array<{
            path: string;
        }>;
    };
    program?: {
        added?: string[];
        removed?: string[];
    };
    /** HTTP 明文拦截三态的全量替换配置。 */
    httpIntercept?: HttpInterceptPolicyConfig;
    /** 进程级网络严格模式开关。 */
    networkStrictMode?: boolean;
    /**
     * 高级拦截开关（genie/genie#116558，Windows 原生隔离）。
     *
     * 进程级全局裸布尔，sidecar 收到后直接经 `sandbox.rules.set_config` 下发。
     * 仅 Windows 有执行面：非 win 平台由下发侧直接跳过（不进 IPC）。
     */
    advancedInterception?: boolean;
    /**
     * 删除保护开关（genie/genie#176279，macOS 注入删除接入废纸篓）。
     *
     * 会话级裸布尔，sidecar 收到后直接经 `sandbox.rules.set_config` 下发。
     * 仅 macOS 有执行面：非 darwin 平台由下发侧直接跳过（不进 IPC）。
     */
    recyclebinEnabled?: boolean;
}
/** 运行时校验规则增量 payload，拒绝畸形对象进入 sandbox session。 */
export declare function isValidSandboxRulesDelta(value: unknown): value is SandboxRulesDelta;
/** 聚合规则同步中的多个 IPC 失败，供宿主统一保留失败分档。 */
export declare class SandboxRulesApplyError extends Error {
    readonly errors: Error[];
    constructor(errors: Error[]);
}
