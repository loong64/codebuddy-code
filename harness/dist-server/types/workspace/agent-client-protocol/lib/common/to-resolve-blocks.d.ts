/**
 * to-resolve-blocks — chip → agentserver msgresolve 入参的机械翻译层。
 *
 * 客户端的 chip 是 `resource_link` + `_meta.mentionType`（服务 UI 的 pill / tooltip）；
 * 后端 `POST /console/as/message/resolve` 只认 `type: "text"` +
 * `_meta.agentserverResourceType` / `agentserverResourceValue`
 * （见 `msgresolve/resolver_chips_v2.go::extractChip`）。本模块只做形态翻译，
 * 不做去重、不做排序、不查任何接口。
 *
 * 各类 block 的去处：
 *   - `mentionType === 'todo'`    → text + `agentserverResourceType: 'todo'`
 *   - `mentionType === 'message'` → text + `agentserverResourceType: 'message'`
 *   - `netdrive://` resource_link → 原样透传（后端要读它的 `_meta` 渲染
 *     `<tdrive_attachments>`，见 `msgresolve/netdrive_v2.go`）
 *   - 其余 resource_link         → 转 text badge
 *   - text / image               → 原样透传
 *
 * `text` 字段的取值不是可有可无的装饰：后端解析失败时会**保留原 block** 并挂
 * `_meta.resolve_error`，此时这段文本就是模型唯一能看到的线索，所以必须写成人类
 * 可读的原文占位，并与 replay 侧的裸文本还原正则严格对偶。
 *
 * 放共享包的理由：agent-ui（云端任务）与 daemon（本地会话）都要往同一个接口发同一种
 * 形态。各写一份必然漂移，而漂移的表现是「后端认不出这个 chip」——静默降级成一段
 * 无意义的占位文本，没有任何测试会红。
 */
import type { ContentBlock } from '@agentclientprotocol/sdk/unstable' with { 'resolution-mode': 'import' };
/**
 * 后端 `msgresolve/handler.go::maxContentBlocks` —— 超出直接返 400。
 * 调用方必须在发请求前自行判定，超限时改走本地组装分支。
 */
export declare const MAX_RESOLVE_CONTENT_BLOCKS = 50;
/** @msg chip 的 mentionType 字面量（后端 `def.ResourceTypeMessage` 同值）。 */
export declare const MESSAGE_REFERENCE_MENTION_TYPE = "message";
/**
 * 占位符文案清洗：`\r\n\t` 折叠成单空格后 trim，**普通空格保留**。
 *
 * 「格式冻结」口径的一部分（与 `encodeMsgSnippetForOccupier` 成对使用），必须与
 * daemon `user-prompt-service.ts` 和 Go `msgresolve/occupier_v2.go::sanitizeOccupierText`
 * 逐字一致。
 */
export declare function sanitizeOccupierText(text: string | undefined): string;
/** @msg 占位符里 snippet 的转义（反斜杠与双引号）。 */
export declare function encodeMsgSnippetForOccupier(snippet: string): string;
/** 从 `todo://<id>` 取 todoId。 */
export declare function parseTodoIdFromUri(uri: string | undefined): string | undefined;
/** toResolveBlocks 的可选行为。 */
export interface ToResolveBlocksOptions {
    /**
     * 剥离本地路径：非 netdrive 的 resource_link 只发 `@<文件名>`，不发编码后的 URI。
     *
     * 本地会话的 prompt 里会有 `file://` 之类的 resource_link，URI 是用户本机的绝对
     * 路径。默认的 badge 编码会把整个 URI 写进 text 一起发到云端 —— 云端任务链路从来
     * 没有本地文件路径，这是本地会话接入时**新引入**的外发数据面，所以 daemon 必须开。
     */
    stripLocalPaths?: boolean;
}
/**
 * 把剩余的 resource_link 转成纯 text badge。
 *
 * `netdrive://` 保留原状 —— 后端要读它的 `_meta` 渲染 `<tdrive_attachments>`。
 * 其余只留 badge text、丢掉 `providerData`：providerData 只服务于 UI replay，
 * 模型只需看到 badge 文本。
 */
/**
 * 斜杠面板 skill 块的 uri 规约（skill chip 回放丢失修复）。
 *
 * 两条插入路径产出的 skill 块 uri 不同：
 *   - 加号菜单 / 项目技能选择器：`skill://<name>`（prompt-codec encode 成 `@skill:"名"`
 *     typed badge，回放 decode 能完整还原 chip）；
 *   - `/` 斜杠面板：`command://<name>` + `_meta.mentionType: 'skill'`（use-phrase-search
 *     与 command 共用构造，只按 mentionType 区分）。
 *
 * prompt-codec 的 encode 按 **uri 前缀**分流：`command://` 分支编码成裸 `/名称` 文本
 * 并丢掉全部 `_meta`；回放侧裸 `/中文` 过不了 ASCII slash 规则、也拼不回
 * `mentionType:'skill'` → chip 变纯文本（turn 结束 history 重挂后 skill chip 消失）。
 * 这里在 encode 前把 skill 语义的 `command://` 规约成 `skill://`，让 badge 走
 * `@skill:` 分支；decode 端 typed badge 还原已存在，无需改动。
 */
export declare function normalizeSlashSkillUri(block: ContentBlock): ContentBlock;
/**
 * 把已准备好的 prompt blocks 翻译成 msgresolve 的 `content` 入参。
 *
 * @param blocks - 已过发送前处理的 blocks（含原始 @todo / @msg chip）
 * @param projectId - 当前会话所属项目 id（chip 自带 projectId 时优先用 chip 的）
 * @param options - 见 ToResolveBlocksOptions
 */
export declare function toResolveBlocks(blocks: ContentBlock[], projectId: string, options?: ToResolveBlocksOptions): ContentBlock[];
