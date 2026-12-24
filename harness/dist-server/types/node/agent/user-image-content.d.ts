import { type Session } from '../../vendor/cbc-core/node/index.js';
import type { UserMessageItem } from '../../vendor/cbc-shared/node/index.js';
interface ImageContentLogger {
    info(message: string): void;
    warn(message: string): void;
}
/**
 * 用户消息里图片的模型侧加工（#140576），新一轮 prompt 与 steer 共用同一份实现：
 * - run 起点由 `ImageCompressionAgentRunInterceptor` / `ImageFilterAgentRunInterceptor` 调用；
 * - steer 在插入点对模型输入副本调用（它不经过 run 拦截器，而是在 run 中途进入 RunState）。
 */
export declare namespace UserImageContent {
    /**
     * 压缩 data URI 图片；就地替换，失败保留原图。
     *
     * 先按短边缩放；缩放结果仍超过模型入口的 5 MiB 上限（不处理就会被换成占位文字）时，
     * 再按 Read 同款口径做体积收敛。未超限的图只做短边缩放。
     *
     * `deferTiling` 由每轮开头那个压缩拦截器传入：长图留到 850 切块，这里先不压，
     * 否则短边一压就切成窄条。其他调用方（steer、裸 Runner）不传，行为不变。
     */
    function compress(message: {
        content: unknown;
    }, logger?: ImageContentLogger, options?: {
        deferTiling?: boolean;
    }): Promise<void>;
    /** 模型不支持图片时去掉 input_image；返回去掉的张数。 */
    function strip(message: UserMessageItem): number;
    /** steer 插入点：按会话当前模型能力过滤 / 压缩模型输入副本，与 run 起点的两个拦截器结果一致。 */
    function prepareForModel(session: Session, messages: UserMessageItem[], logger?: ImageContentLogger): Promise<void>;
}
export {};
