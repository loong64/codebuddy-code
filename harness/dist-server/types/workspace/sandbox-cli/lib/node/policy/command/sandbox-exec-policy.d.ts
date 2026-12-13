export type SandboxExecDecision = 'allow' | 'prompt' | 'forbidden';
export interface SandboxExecPolicyRuleConfig {
    prefix: string[];
    reason?: string;
}
export interface SandboxExecPolicyRule extends SandboxExecPolicyRuleConfig {
    decision: Exclude<SandboxExecDecision, 'prompt'>;
    source?: 'builtin' | 'user';
}
export interface SandboxExecPolicyMatch {
    decision: SandboxExecDecision;
    rule?: SandboxExecPolicyRule;
}
export interface SandboxExecPolicyUserRules {
    allow?: SandboxExecPolicyRuleConfig[];
    forbidden?: SandboxExecPolicyRuleConfig[];
}
export interface SandboxExecPolicyPreset {
    allow: readonly SandboxExecPolicyRule[];
    forbidden: readonly SandboxExecPolicyRule[];
}
/**
 * 无副作用地匹配静态命令安全策略。
 *
 * 调用方提供产品预设与用户规则；共享层负责匹配与复合命令聚合。
 */
export declare function matchSandboxExecPolicy(command: string, preset: SandboxExecPolicyPreset, userRules?: SandboxExecPolicyUserRules): SandboxExecPolicyMatch;
/** 在配置更新时准备规则快照，后续匹配复用规则，不缓存命令裁决。 */
export declare function createSandboxExecPolicyMatcher(preset: SandboxExecPolicyPreset, userRules?: SandboxExecPolicyUserRules): (command: string) => SandboxExecPolicyMatch;
