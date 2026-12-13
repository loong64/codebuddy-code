import { type FileRuleActions } from './file-rule-action.js';
import { type SecurityCenterOrderedRuleBase } from './rule-config.js';
export * from './file-rule-action.js';
/** File access policy uses the Center DSL, not the legacy filesystem/risk model. */
export interface FilePolicyRule {
    path: string;
    isDirectory: boolean;
    action: string;
    comment?: string;
    ruleRef?: string;
}
/** Existing Security Center storage/UI format. Conversion preserves order and actions. */
export interface FileRuleSettings extends FileRuleActions {
    path: string;
    isDirectory?: boolean;
    id?: string;
    source?: SecurityCenterOrderedRuleBase['source'];
}
export declare const FILE_ACTION_ASK = "read=ask|write=ask|delete=ask";
export declare const FILE_ACTION_PROTECT_MUTATION = "read=allow|write=ask|delete=ask";
export declare const FILE_ACTION_PROTECT_DELETE = "read=allow|write=allow|delete=ask";
export declare function isDirectoryRulePattern(rulePath: string): boolean;
export declare function fromFileRuleSettings(rule: FileRuleSettings): FilePolicyRule;
export declare function toFileRuleSettings(rule: FilePolicyRule): FileRuleSettings;
/** Legacy settings adapter. Only explicit saved values enter here, never merged defaults. */
export declare function resolveConfiguredFileRules(orderedRules: readonly FileRuleSettings[] | undefined, legacy: {
    denyRead?: readonly string[];
    denyWrite?: readonly string[];
    allowWrite?: readonly string[];
} | undefined, defaultRules: readonly FilePolicyRule[]): FilePolicyRule[];
