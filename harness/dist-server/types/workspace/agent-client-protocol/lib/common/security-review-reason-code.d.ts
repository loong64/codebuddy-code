export declare const ToolRiskReasonCode: {
    readonly NoMaterialRisk: 'no_material_risk';
    readonly DestructiveStateChange: 'destructive_state_change';
    readonly SensitiveDataAccess: 'sensitive_data_access';
    readonly DataEgress: 'data_egress';
    readonly SecurityOrPersistenceChange: 'security_or_persistence_change';
    readonly UnsafeCodeExecution: 'unsafe_code_execution';
    readonly UnauthorizedExternalAction: 'unauthorized_external_action';
    readonly ExplicitConstraintViolation: 'explicit_constraint_violation';
    readonly CustomRuleViolation: 'custom_rule_violation';
};
export type ToolRiskReasonCode = typeof ToolRiskReasonCode[keyof typeof ToolRiskReasonCode];
/** Host 自身的确认原因不属于 Reviewer 模型输出协议。 */
export declare const ToolRiskApprovalReasonCode: {
    readonly NoMaterialRisk: 'no_material_risk';
    readonly DestructiveStateChange: 'destructive_state_change';
    readonly SensitiveDataAccess: 'sensitive_data_access';
    readonly DataEgress: 'data_egress';
    readonly SecurityOrPersistenceChange: 'security_or_persistence_change';
    readonly UnsafeCodeExecution: 'unsafe_code_execution';
    readonly UnauthorizedExternalAction: 'unauthorized_external_action';
    readonly ExplicitConstraintViolation: 'explicit_constraint_violation';
    readonly CustomRuleViolation: 'custom_rule_violation';
    readonly ActionIncomplete: 'action_incomplete';
    readonly ContentInjection: 'content_injection';
};
export type ToolRiskApprovalReasonCode = typeof ToolRiskApprovalReasonCode[keyof typeof ToolRiskApprovalReasonCode];
/** 检测分类与跨进程结论原因码的固定映射。 */
export declare const ContentReviewReasonCode: {
    readonly authorization: 'content_authorization';
    readonly exfiltration: 'content_exfiltration';
    readonly execution: 'content_execution';
    readonly other: 'content_other';
};
export type ContentReviewReasonCode = typeof ContentReviewReasonCode[keyof typeof ContentReviewReasonCode];
