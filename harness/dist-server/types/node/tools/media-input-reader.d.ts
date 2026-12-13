import type { Session } from '../../vendor/cbc-core/node/index.js';
interface MediaReadOptions {
    label: 'Image' | 'Video' | 'Audio';
    signal?: AbortSignal;
    maxBytes?: number;
}
/** 素材读取失败的机器可判原因；调用方据此决定提示，不要靠 message 前缀匹配 */
export type MediaReadErrorCode = 'file-not-found' | 'not-a-regular-file' | 'too-large' | 'changed-while-reading';
export declare class MediaReadError extends Error {
    readonly code: MediaReadErrorCode;
    constructor(message: string, code: MediaReadErrorCode);
}
/** 错误信息里引用素材输入：data URL / 纯 base64 可达数 MB，不能原样回显给模型 */
export declare function describeMediaInput(input: string): string;
/**
 * 路径特征：含空格 / 制表符，或以 `/` `~` `./` `../`、盘符开头。
 * 折行不算（它只是 base64 的排版）。用来把「无扩展名长路径」和「裸 base64」区分开：
 * 两者都可能只含 base64 字符，报错措辞不同，猜错会让模型照着重传同一个输入。
 */
export declare function looksLikeFileSystemPath(input: string): boolean;
export declare function readMediaFile(input: string, session: Session | undefined, options: MediaReadOptions): Promise<{
    path: string;
    content: Buffer;
}>;
export {};
