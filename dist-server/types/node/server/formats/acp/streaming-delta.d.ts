import type { AgentModelEvent, SessionSourceEvent } from '../../types';
/** One model response of one agent or member; the ACP formatter keys tool inputs by it. */
export declare function modelResponseLane(source: AgentModelEvent): string;
/**
 * What a raw model event carries for ACP: `delta` when every update is a message, thought or
 * tool-argument fragment, `empty` when it projects to nothing, `undefined` when it carries
 * anything else (a tool start, final arguments, provider metadata). `response_done` closes
 * its lane and is always `undefined`.
 */
export declare function modelEventContent(source: AgentModelEvent): 'delta' | 'empty' | undefined;
/**
 * 一帧在投递队列里大致占用的字节数（UTF-16 码元 ×2 加对象开销）。
 *
 * 队列指标长期只有「帧数」（`sessionEventBacklog` / `sessionEventDelivery`），而正文、思考、
 * 工具参数一帧可以是几十 KB。`#205983` 只拿到 2912 这个帧数，无法判断堆是被哪些帧顶起来的：
 * 2912 个 200 字节的文本 delta 只有几百 KB，2912 个 100 KB 级工具参数帧（每帧带全量入参快照，
 * 见 `acp-tool-args-throttle.ts` 的实测 3126 帧 / 316 MB）却是数百 MB。
 *
 * 这里只读已经存在的字符串长度，不做序列化，保证每次 push 都能廉价计价。
 */
export declare function streamedBytes(source: SessionSourceEvent): number;
/**
 * 积压归类键：同一类帧的放大行为一致，排查时要能一眼分开。
 *
 * - `text` / `thought` / `tool-args` 是流式逐段帧，量最大；
 * - `model` 是未识别的原始模型帧；
 * - `complete:<type>` 是完整体与输入项（每帧带全量内容，单帧可能很大但不丢）；
 * - `done` / `run:` / `lifecycle:<type>` 是终态与控制帧。
 *
 * 返回值是常量或新拼字符串，不持有上游大对象的切片。
 */
export declare function eventKind(source: SessionSourceEvent): string;
/**
 * Model responses that lost a delta. Each one ends where the ACP formatter ends its lane: on
 * its `response_done`, on its root run's completion, or when its member stops running.
 */
export declare class DroppedResponses {
    private readonly lanes;
    has(source: AgentModelEvent): boolean;
    add(source: AgentModelEvent): void;
    end(source: SessionSourceEvent): void;
}
