import fs from 'node:fs';
import { Logger } from '@celljs/core';
import { type FileVersion, FileVersionStore } from './checkpoint-protocol.js';
/** bigint：Windows 的文件 ID 是 64 位，转成 number 会丢精度，把不同文件误认成同一个。 */
export type FileState = Pick<fs.BigIntStats, 'isFile' | 'dev' | 'ino' | 'size' | 'mtimeNs' | 'ctimeNs'>;
/**
 * 本进程确认过的事实：自 since 起，filePath 指向的文件对象（dev/ino）内容与 backupFileName 相同。
 * 只有两种来源——保存这份备份时复制的就是它，或逐字节比较确认过——且都要求操作前后文件的身份、
 * 大小和时间戳完全没变。只存在内存中，不落盘。
 */
export interface VerifiedSource {
    backupFileName: string;
    dev: bigint;
    ino: bigint;
    size: bigint;
    /** 开始复制/比较之前的时间：此后对该文件的任何写入，时间戳都不会早于它（误差由时间窗口兜住）。 */
    since: number;
}
/**
 * 当前文件是否仍是 verified 记录的那个文件对象、且记录之后没被写过（为 true 时内容必然仍与备份一致）。
 * - dev/ino 相同：路径没被换成别的文件（父目录整体替换、符号链接改指向、改名覆盖都会换掉文件对象）。
 * - mtime 与 ctime 都早于记录时间：写入会更新两者；mtime 可被 touch -d、cp -p 等改回旧值，ctime 不能。
 * - 备份仍是同样大小的普通文件：备份被删或被改时不再沿用，交给比较重新保存。
 */
export declare function isStillVerifiedSource(current: FileState, backup: Pick<fs.BigIntStats, 'isFile' | 'size'>, verified: VerifiedSource): boolean;
export declare function isSameFileState(before: FileState, after: FileState): boolean;
export declare class FileVersionStoreImpl implements FileVersionStore {
    protected readonly logger: Logger;
    /** sessionId → filePath → 最近一次确认（见 VerifiedSource）；Map 顺序即会话最近使用顺序。 */
    private readonly verifiedSources;
    protected init(): void;
    save(sessionId: string, fileVersion: FileVersion): Promise<void>;
    get(sessionId: string, backupFileName: string): Promise<string | undefined>;
    equalsFile(sessionId: string, backupFileName: string, filePath: string): Promise<boolean | undefined>;
    isUnchangedSinceBackup(sessionId: string, backupFileName: string, filePath: string): Promise<boolean | undefined>;
    private isStillVerified;
    /** before/after 齐全且完全一致时记下确认结果，否则作废该文件的旧记录。 */
    private rememberVerifiedSource;
    cleanup(sessionId: string): Promise<void>;
}
