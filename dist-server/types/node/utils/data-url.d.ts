export interface Base64DataUrl {
    /** 小写的 MIME，如 `image/png` */
    mimeType: string;
    /** 逗号之后的载荷（未校验字符集；Buffer.from(..., 'base64') 会跳过非法字符） */
    base64: string;
}
/**
 * 拆分 `data:<mime>;base64,<payload>`。只在前 256 个字符里找头部，不对整串跑正则：
 * 载荷可达数十 MB，整串正则与 split 都会无谓地扫描 / 复制它。
 */
export declare function splitBase64DataUrl(value: string): Base64DataUrl | undefined;
/** base64 解码后的字节数上界，用于在 Buffer.from 之前拒绝超限载荷 */
export declare function base64ByteLengthUpperBound(base64: string): number;
