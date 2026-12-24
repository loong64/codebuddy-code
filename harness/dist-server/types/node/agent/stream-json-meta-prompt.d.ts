import type { AgentInputItem } from '../../vendor/cbc-shared/node/index.js';
/** 拒绝携带斜杠命令的 meta prompt 时的统一错误文案（与 ACP 入口对齐）。 */
export declare const STREAM_JSON_META_SLASH_COMMAND_ERROR = "Meta prompts cannot carry slash commands";
/**
 * 斜杠命令会在用户看不到的情况下执行，stream-json meta prompt 一律拒绝。
 * 判据与命令拦截器同源：先剥除 `<system-reminder>` 等不可见注入，再经
 * `parseCommandEnvelope` 解开 `<user_query>` / `<channel>` 外壳，任意可见文本块以 `/` 开头即拒。
 */
export declare function isStreamJsonMetaSlashCommand(items: ReadonlyArray<AgentInputItem>): boolean;
/**
 * 识别并标记 stream-json 入站 meta prompt（`_meta['codebuddy.ai'].isMeta === true`）。
 *
 * - 支持两种载体：请求级 `requestMeta`（常驻 stdin 经 `prepareStreamJsonTurn` 透传）
 *   以及逐行 `UserMessage._meta`（一次性管道 / 直接 HTTP 传入 JSON 行）。
 * - 仅严格布尔 `true` 生效，其余取值按普通 prompt 放行。
 * - 命中 meta 且携带可见 `/` 斜杠命令时直接抛错拒绝，早于所有拦截器与落盘。
 */
export declare function applyStreamJsonMetaPrompt(pipeInput: string, requestMeta: Record<string, unknown> | null | undefined, items: ReadonlyArray<AgentInputItem>): {
    hasMetaPrompt: boolean;
    metaItems: AgentInputItem[];
};
