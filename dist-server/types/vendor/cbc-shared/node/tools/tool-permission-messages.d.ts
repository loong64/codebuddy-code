export declare const TOOL_REJECT_RESULT_CONTENT: string;
export declare const USER_DECLINED_TO_ANSWER_QUESTIONS = "User declined to answer questions";
/**
 * Result for a call an unattended host (wb) declined without a reason of its own: nobody can approve
 * it, so it is not the user's decision, and waiting for one would never end.
 */
export declare const UNATTENDED_TOOL_REJECT_RESULT_CONTENT: string;
export declare const UNATTENDED_TOOL_REJECT_RESULT_DISPLAY = "Declined automatically (unattended run, no one to approve)";
export declare const UNATTENDED_QUESTIONS_SKIPPED_DISPLAY = "Skipped automatically (unattended run, no one to answer)";
/**
 * Result for a same-response call that was waiting behind a call the user rejected: the SDK
 * patch runs nothing after a pending approval, so this call never executed.
 */
export declare const TOOL_SKIPPED_AFTER_REJECTION_CONTENT: string;
export declare const TOOL_SKIPPED_AFTER_REJECTION_DISPLAY = "Skipped (an earlier tool call was rejected)";
export declare const PERMISSION_DENIED_GUIDANCE: string;
//# sourceMappingURL=tool-permission-messages.d.ts.map