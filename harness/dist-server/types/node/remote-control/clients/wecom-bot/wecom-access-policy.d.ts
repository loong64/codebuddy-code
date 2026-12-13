/**
 * WeCom inbound access & group policy gate.
 *
 * Enforced uniformly BEFORE approval replies, slash commands, and agent dispatch
 * so slash commands can never bypass allowlist or group policies.
 */
export type WecomGroupPolicy = 'open' | 'allowlist' | 'disabled';
export interface WecomAccessPolicy {
    /** Optional WeCom userid allowlist (empty / omitted = allow all users). */
    allowedUsers?: readonly string[];
    /** Optional WeCom group chatid allowlist (used when groupPolicy === 'allowlist' or explicitly set). */
    allowedChats?: readonly string[];
    /** Group chat policy: 'open' (default, backwards-compatible), 'allowlist', or 'disabled'. */
    groupPolicy?: WecomGroupPolicy;
    /** Whether slash commands are enabled for this bot instance (default: true). */
    slashCommandsEnabled?: boolean;
}
export interface WecomInboundAccessInput {
    userId: string;
    chatid: string;
    chattype: 'single' | 'group' | 'topic' | string;
    policy?: WecomAccessPolicy;
}
export type WecomInboundAccessDecision = {
    allowed: true;
} | {
    allowed: false;
    reason: 'group-disabled' | 'user-not-allowed' | 'chat-not-allowed';
};
export declare const ENV_KEY_WECOM_ALLOWED_USERS = "CODEBUDDY_WECOM_ALLOWED_USERS";
export declare const ENV_KEY_WECOM_ALLOWED_CHATS = "CODEBUDDY_WECOM_ALLOWED_CHATS";
export declare const ENV_KEY_WECOM_GROUP_POLICY = "CODEBUDDY_WECOM_GROUP_POLICY";
/**
 * Resolve effective access policy for a WeCom bot instance.
 * Instance-level fields take precedence over environment defaults.
 */
export declare function resolveWecomAccessPolicy(instancePolicy?: WecomAccessPolicy): WecomAccessPolicy;
/**
 * Evaluate whether an inbound WeCom message is permitted to proceed.
 */
export declare function checkWecomInboundAccess(input: WecomInboundAccessInput): WecomInboundAccessDecision;
