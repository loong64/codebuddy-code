/**
 * ImageGen 参数规整：LLM 填完参数、发给 miora-media 之前，把「写法不同但意思确定」的值改成模型声明的写法。
 * 只做不改变意图的改写；规整后仍不在模型支持列表里的值原样交给服务端，由 NormalizeImage 拒绝并列出可选值。
 * 参考图未指定比例时，可按首图选择最近的声明比例。
 * 纯函数，不做 I/O。
 */
/** 比较用的键：小写、去掉空白 / - / _ ，使 `Nano-Banana 2` 与 `nanobanana2` 视为同名 */
export declare function modelNameKey(value: string): string;
export interface NamedModel {
    model_id: string;
    label?: string;
    displayName?: string;
}
/**
 * 按 id / 展示名匹配模型：先精确（忽略大小写），再按 modelNameKey。
 * 规整后命中多个时不猜，返回全部候选供调用方报错。
 */
export declare function matchModelName<T extends NamedModel>(models: T[], requested: string): {
    match?: T;
    ambiguous?: T[];
};
/** `16/9`、`16x9`、`16 : 9`、`32:18` → `16:9`；`1.91:1` 这类小数比保留原数值；无法解析返回 undefined */
export declare function canonicalRatio(value: string): string | undefined;
/** 按首张参考图的宽高比选最近的模型支持比例，与服务端的匹配口径一致。 */
export declare function nearestAspectRatio(width: number, height: number, allowed: string[]): string | undefined;
/** 与服务端 resolutionRank 一致：K 档与 P 档放到同一刻度（1K≈1080、1.5K≈1280、2K≈1440、4K≈2160） */
export declare function resolutionRank(value: string): number | undefined;
/**
 * 比例：约分后与模型声明比对，命中就换成声明里的写法；没命中只统一分隔符、保留原数值
 * （`21/9` → `21:9`，不约成 `7:3`：服务端报错里出现用户没写过的值会让人看不懂）；无法解析原样返回
 */
export declare function normalizeAspectRatio(value: string, allowed?: string[]): string;
/** 分辨率：换成模型声明里同名（忽略大小写）或同档位的写法；未声明列表时统一大写；都不行就原样返回 */
export declare function normalizeResolution(value: string, allowed?: string[]): string;
/** 尺寸：`1536 x 1024`、`1536*1024`、`1536X1024` → `1536x1024`；无法解析原样返回 */
export declare function normalizeSize(value: string): string;
/** 已规整的 `WxH` 对应的约分比例（`1536x1024` → `3:2`）；不是这种写法返回 undefined */
export declare function sizeRatio(size: string): string | undefined;
export declare function isDefaultModelAlias(model: string): boolean;
/** 选用户偏好（存在且可用）> 服务端默认 > 首个可用模型 */
export declare function pickDefaultModel<T extends {
    model_id: string;
    default?: boolean;
}>(usable: T[], preference: string | undefined, defaultModel: string | undefined): T | undefined;
/** 文件名主干：保留各语言文字、数字、`-` `_`，其余换成 `_`，连续的合并、首尾的去掉 */
export declare function fileNameStem(value: string, maxLength: number): string;
/** 本地时间戳 `2026-11-19_15-41-24`（文件名用，按用户所在时区） */
export declare function localTimestamp(date?: Date): string;
/** 与服务端 ValidatePrompt 一致：按字符（码点）计数，未声明上限时为 4000 */
export declare function promptOverLimit(prompt: string, limit: number | undefined): {
    length: number;
    limit: number;
} | undefined;
