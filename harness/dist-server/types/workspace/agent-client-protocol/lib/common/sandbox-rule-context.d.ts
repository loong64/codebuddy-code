import { type FileApprovalScope, type SandboxRuleContext } from '../../../sandbox-cli/lib/common/sandbox-rule-context.js';
export { parseFileApprovalScope, parseSandboxRuleContext, type FileApprovalScope, type SandboxRuleContext, type SandboxRuleCause, type SandboxRuleDomain, type SandboxRuleSource } from '../../../sandbox-cli/lib/common/sandbox-rule-context.js';
export declare const SANDBOX_RULE_CONTEXT_META_KEY = "codebuddy.ai/sandboxRuleContext";
export declare const FILE_APPROVAL_SCOPE_META_KEY = "codebuddy.ai/fileApprovalScope";
/**
 * 目录授权的专用应答 optionId，不出现在 requestPermission 的选项列表中。
 * 只有展示了 fileApprovalScope 的卡片会回传它；按选项 kind 自动应答的 IM、
 * 自动化或旧 UI 选不到它，因而无法替用户登记目录授权。
 */
export declare const FILE_DIRECTORY_APPROVAL_OPTION_ID = "allow_directory";
export declare const FILE_DIRECTORIES_APPROVAL_OPTION_ID = "allow_directories";
export declare function fileDirectoryApprovalOptionId(scope: FileApprovalScope): string;
export declare function parseSandboxPermissionMetadata(meta: unknown): {
    ruleContext?: SandboxRuleContext;
    fileApprovalScope?: FileApprovalScope;
};
