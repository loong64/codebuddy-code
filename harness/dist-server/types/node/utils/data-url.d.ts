export interface Base64DataUrl {
    /** 小写的 MIME，如 `image/png` */
    mimeType: string;
    /** 逗号之后的载荷（未校验字符集；Buffer.from(..., 'base64') 会跳过非法字符） */
    base64: string;
}
/**
 * 拆分 `data:<mime>[;<param>...];base64,<payload>`。只在前 256 个字符里找头部，不对整串跑正则：
 * 载荷可达数十 MB，整串正则与 split 都会无谓地扫描 / 复制它。
 */
export declare function splitBase64DataUrl(value: string): Base64DataUrl | undefined;
/**
 * 模型把素材载荷直接粘进参数时（没有 `data:` 头），返回去掉空白后的 base64 串；否则 undefined。
 * 折行、缩进只是排版，去掉后仍须是纯 base64 字符集。
 *
 * 这只说明「可能是 base64」：无扩展名或含空格的长路径同样落在这个字符集里，
 * 调用方还要用 {@link looksLikeFileSystemPath} 排除路径，再决定报什么错。
 */
export declare function extractBareBase64(value: string): string | undefined;
/** base64 解码后的字节数上界，用于在 Buffer.from 之前拒绝超限载荷 */
export declare function base64ByteLengthUpperBound(base64: string): number;
