export type SandboxRuleDomain = 'file' | 'command' | 'network';
export type SandboxRuleSource = 'enterprise' | 'preset' | 'user';
export type SandboxRuleCause = {
    kind: 'ordered-rule';
    domain: SandboxRuleDomain;
    ruleRef: string;
} | {
    kind: 'sensitive-rule';
    ruleId: string;
    source?: SandboxRuleSource;
} | {
    kind: 'policy';
    code: string;
};
export interface SandboxRuleContext {
    causes: SandboxRuleCause[];
}
export type FileApprovalScope = ({
    directory: string;
    directories?: never;
} & FileApprovalProperties) | ({
    directory?: never;
    directories: string[];
} & FileApprovalProperties);
interface FileApprovalProperties {
    operation: 'read' | 'write' | 'delete';
    recursive: boolean;
    lifetime: 'session';
}
/** 仅复制显示所需字段，不能将归因标识作为授权凭证。 */
export declare function parseSandboxRuleContext(value: unknown): SandboxRuleContext | undefined;
export declare function parseFileApprovalScope(value: unknown): FileApprovalScope | undefined;
export {};
