/**
 * 企微 channels 目录下小型 JSON 文件的读写原语（outbox 与 chat 绑定共用）。
 * 原子写：同目录 tmp + rename；失败不留半成品。读失败一律当「没有」。
 */
export declare function writeJsonAtomic(file: string, value: unknown, options?: {
    overwrite?: boolean;
}): void;
export declare function readJson<T>(file: string): T | undefined;
export declare function removeFile(file: string): void;
