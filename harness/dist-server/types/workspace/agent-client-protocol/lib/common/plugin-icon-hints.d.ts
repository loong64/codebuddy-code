import type { ContentBlock } from '@agentclientprotocol/sdk/unstable' with { 'resolution-mode': 'import' };
/** Display-only hints for multiple plugin badges in one persisted input_text. */
export declare const ACP_PLUGIN_ICONS_PROVIDER_DATA_KEY = "acpPluginIcons";
export declare function readSafePluginIconUrl(value: unknown): string | undefined;
/** Extract only external icon references, never copy the user's text or inline image bytes. */
export declare function collectPluginIconHints(blocks: unknown): Record<string, string> | undefined;
export declare function restorePluginIconHint(block: ContentBlock, providerData?: Record<string, unknown>): ContentBlock;
