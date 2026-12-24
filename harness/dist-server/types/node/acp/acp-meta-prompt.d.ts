import type { PromptRequest } from './acp-protocol';
/**
 * 上层经 `_meta['codebuddy.ai'].isMeta === true` 声明的 meta prompt：模型可见，
 * 但落历史时带 `providerData.isMeta`，不作为用户输入展示（TUI / ACP 回放隐藏、不参与标题、
 * 不可 ↑ 编辑、本轮不回填 userMessageId）。仅严格 `true` 生效，其余取值走普通 prompt。
 */
export declare function isAcpMetaPrompt(request: Pick<PromptRequest, '_meta'>): boolean;
/** 斜杠命令会在用户看不到的情况下执行，meta prompt 一律拒绝。判据与本地命令检测同源（可见文本）。 */
export declare function isAcpMetaSlashCommand(request: Pick<PromptRequest, 'prompt'>): boolean;
export declare function markAcpAutomationPromptItems(items: ReadonlyArray<unknown>, request: Pick<PromptRequest, '_meta'>): void;
export declare function markAcpMetaPromptItems(items: ReadonlyArray<unknown>): void;
