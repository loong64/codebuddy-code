export interface WecomChannelAttachment {
    placeholder?: string;
    file_name?: string;
    name?: string;
    download_url?: string;
    cookie_name?: string;
    cookie_value?: string;
}
export declare const WECOM_CHANNEL_ATTACHMENT_MAX_BYTES: number;
/** Only official WeCom attachment hosts may receive the temporary download cookie. */
export declare const WECOM_ATTACHMENT_HOST_SUFFIXES: readonly ["qyapi.weixin.qq.com", "drive.weixin.qq.com", "szfront.wxwork.qq.com", "wxwork.qq.com", "wework.qpic.cn", "qpic.cn"];
/** Validate an outbox-supplied workspace root on the host before any disk read/write. */
export declare function assertSafeWecomWorkspaceRoot(rawRoot: string | undefined): Promise<string>;
/** Ensure a download destination stays inside workspaceRoot and never overwrites protected files. */
export declare function assertSafeWecomDownloadPath(outputPath: string, root?: string): Promise<void>;
/** Ensure a cleanup target stays strictly inside workspaceRoot (not root itself) and not protected. */
export declare function assertSafeWecomCleanupPath(targetPath: string, root?: string): Promise<void>;
/** Resolve a caller-supplied workspace path; absolute paths are accepted only inside cwd. */
export declare function resolveWorkspacePathForWecom(rawPath: string, root?: string): string;
export declare function readWorkspaceFileForWecom(rawPath: string, root?: string): Promise<{
    buffer: Buffer;
    filename: string;
}>;
/** Downloads stay inside the workspace; an output_path keeps its relative directory. */
export declare function resolveWecomAttachmentPath(rawPath: string | undefined, root?: string): string;
export declare function findWecomAttachment(attachments: WecomChannelAttachment[], selector: {
    name?: string;
    placeholder?: string;
}): WecomChannelAttachment | undefined;
export declare function downloadWecomAttachment(attachment: WecomChannelAttachment, outputPath: string, fetchFn?: typeof fetch): Promise<{
    path: string;
    bytes: number;
    contentType: string;
    detected_kind: WecomAttachmentInspection['kind'];
    readable: boolean;
    readable_reason: string;
    text_preview?: string;
}>;
export interface WecomAttachmentInspection {
    kind: 'text' | 'json' | 'zip' | 'pdf' | 'image' | 'iwork' | 'binary';
    readable: boolean;
    reason: string;
    text?: string;
}
/** Sniff common container formats; the model gets an honest answer instead of trusting content-type. */
export declare function inspectWecomAttachment(bytes: Buffer, name?: string): WecomAttachmentInspection;
