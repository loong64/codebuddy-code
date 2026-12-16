/**
 * 把新到的思考接到尾部窗口上。
 *
 * 窗口超出后用 `copyString` 切开，避免 `slice` 继续持有整块超长 delta。
 */
export declare function appendReasoningTail(previous: string, delta: string): string;
/**
 * 尾部是不是同一短片段在原地打转。
 *
 * 只看结尾连续重复。前面的正常思考、以及已经开始输出正文的轮次，都不走这里。
 */
export declare function isDegenerateReasoningLoop(text: string): boolean;
