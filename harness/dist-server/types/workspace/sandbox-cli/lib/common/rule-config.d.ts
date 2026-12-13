export type SecurityCenterRuleSource = 'enterprise' | 'preset' | 'user';
export type SecurityCenterRuleAction = 'allow' | 'ask' | 'deny';
/**
 * 有界传输身份；原始配置ID与权限匹配语义保持不变。
 *
 * 不直接透传原始 id：Windows 命中身份经审计共享内存传回宿主，槽位固定为
 * `rec_rule_ref[96]`（含 NUL），而企业规则 id 来自远端配置、没有长度上限，
 * 截断会定位到错误规则。固定 68 字符的 hash 保证三平台都能精确定位。
 * source 与 domain 参与计算；文件匹配式区分跨版本复用的预设 id。
 * 仅用于展示定位，不得作为授权条件、删除键或裁决缓存键。
 */
export declare function createSandboxRuleRef(domain: 'file' | 'command' | 'network', source: SecurityCenterRuleSource, originalId: string, fileMatcher?: string): string;
export interface SecurityCenterOrderedRuleBase {
    id: string;
    source: SecurityCenterRuleSource;
}
export interface SecurityCenterFileRule extends SecurityCenterOrderedRuleBase {
    path: string;
    read: SecurityCenterRuleAction;
    write: SecurityCenterRuleAction;
    delete: SecurityCenterRuleAction;
}
export interface SecurityCenterCommandRule extends SecurityCenterOrderedRuleBase {
    prefix: string[];
    action: SecurityCenterRuleAction;
    reason?: string;
}
export interface SecurityCenterNetworkRule extends SecurityCenterOrderedRuleBase {
    domain: string;
    action: SecurityCenterRuleAction;
}
export interface SecurityCenterOrderedRuleSet<T> {
    presetVersion: number;
    customized: boolean;
    rules: T[];
}
export interface SecurityCenterOrderedRulesConfig {
    file: SecurityCenterOrderedRuleSet<SecurityCenterFileRule>;
    command: SecurityCenterOrderedRuleSet<SecurityCenterCommandRule>;
    network: SecurityCenterOrderedRuleSet<SecurityCenterNetworkRule>;
}
export type SecurityCenterOrderedRulesCategory = 'file' | 'command' | 'network';
export type SecurityCenterOrderedRulesAuditAction = 'add' | 'delete' | 'update' | 'reorder' | 'reset';
export type SecurityCenterOrderedRulesMutation = {
    [Category in SecurityCenterOrderedRulesCategory]: {
        category: Category;
    } & ({
        action: Exclude<SecurityCenterOrderedRulesAuditAction, 'reset'>;
        rules: SecurityCenterOrderedRulesConfig[Category]['rules'];
    } | {
        action: 'reset';
    });
}[SecurityCenterOrderedRulesCategory];
export interface SecurityCenterOrderedRulesAudit {
    category: SecurityCenterOrderedRulesCategory;
    action: SecurityCenterOrderedRulesAuditAction;
}
