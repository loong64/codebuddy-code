/**
 * 字符权重 · 上下文消耗 5 类目细拆专用。
 *
 * 系数对齐真实 tokenizer 的大致比例：
 * - CJK：约 1.6~1.8 字 / token → 0.6 token / 字；
 * - ASCII 字母与空白：约 4 字符 / token → 0.25 token / 字符；
 * - JSON 标点等其它字符：介于字母与单字符 token 之间 → 0.4 token / 字符。
 *
 * 旧实现把 CJK 设为 1.2、其它符号设为 0.7（近英文 3 倍），会让标点密集的
 * JSON Schema 权重被成倍放大，在归一化中系统性挤压自然语言与系统提示词。
 */
/**
 * 按字符权重把字符串折算成「token 数」估算量（用于 5 类目反向归一化的相对比例）。
 * 真实 token 数由 ACP usage_update.used 决定；本函数仅用作类目分配权重。
 */
export declare function weighted(text: string): number;
