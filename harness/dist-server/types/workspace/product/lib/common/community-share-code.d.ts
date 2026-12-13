/**
 * Community 分享口令的跨运行时识别工具。
 *
 * 规则由产品配置 `InspirationCodeRule` 下发；Desktop 主进程和 Web renderer 必须复用
 * 同一套提取与指纹算法，避免 focus/paste 两条链路对同一剪贴板文本产生不同结论。
 */
/**
 * 远端未下发 `InspirationCodeRule` 时使用的官方口令文案规则。
 *
 * 只认「【Buddy 一下】+ 8 位数字」，不认裸数字和 TAPD 链接，因此不会回到
 * #98006 要避开的误识别。远端一旦下发，仍以远端规则为准。
 */
export declare const DEFAULT_COMMUNITY_SHARE_CODE_RULE = "/\u3010Buddy\\s*\u4E00\u4E0B\u3011\\s*\\$?(\\d{8})(?!\\d)/";
/** 远端规则优先；空值回落到 {@link DEFAULT_COMMUNITY_SHARE_CODE_RULE}。 */
export declare function resolveCommunityShareCodeRule(rule: string | null | undefined): string;
/** 解析 `/pattern/flags` 或裸 pattern；空值和非法规则按未配置处理。 */
export declare function parseCommunityShareCodeRule(rule: string | null | undefined): RegExp | null;
/** 依据远端规则抽取第一个 Community 分享口令。 */
export declare function extractCommunityShareCode(text: string | null | undefined, rule: string | RegExp | null | undefined): string | null;
/** 快速判断文本是否包含 Community 分享口令。 */
export declare function hasCommunityShareCode(text: string | null | undefined, rule: string | RegExp | null | undefined): boolean;
/**
 * 计算剪贴板文本的 FNV-1a 32-bit 指纹。
 * 按 UTF-16 code unit 计算并先统一换行，确保 Node/browser 与 paste/focus 来源一致。
 */
export declare function hashCommunityShareCodeClipboardText(text: string | null | undefined): string;
