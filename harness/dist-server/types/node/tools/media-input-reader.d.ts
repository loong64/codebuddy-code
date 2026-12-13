import type { Session } from '../../vendor/cbc-core/node/index.js';
interface MediaReadOptions {
    label: 'Image' | 'Video' | 'Audio';
    signal?: AbortSignal;
    maxBytes?: number;
}
/** 错误信息里引用素材输入：data URL / 纯 base64 可达数 MB，不能原样回显给模型 */
export declare function describeMediaInput(input: string): string;
export declare function readMediaFile(input: string, session: Session | undefined, options: MediaReadOptions): Promise<{
    path: string;
    content: Buffer;
}>;
export {};
