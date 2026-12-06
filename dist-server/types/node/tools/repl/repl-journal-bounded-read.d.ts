/** options 存在时，宿主 reader 必须在读取/分配之前执行限额，并响应取消。 */
export type JournalReadFile = (path: string, options?: {
    maxBytes: number;
    signal?: AbortSignal;
}) => Promise<Uint8Array>;
/** 仅用于原生 journal 文件，不替换挂载文件系统或普通 image reader。 */
export declare function readReplJournalFileBounded(path: string, { maxBytes, signal }: {
    maxBytes: number;
    signal?: AbortSignal;
}): Promise<Uint8Array>;
