import type { SandboxExecPolicyRule } from '../../workspace/sandbox-cli/lib/node/policy/command/sandbox-exec-policy.js';
export declare const BUILTIN_ALLOW_RULES: SandboxExecPolicyRule[];
export declare const BUILTIN_FORBIDDEN_RULES: SandboxExecPolicyRule[];
export declare const BUILTIN_EXEC_POLICY: {
    allow: SandboxExecPolicyRule[];
    forbidden: SandboxExecPolicyRule[];
};
