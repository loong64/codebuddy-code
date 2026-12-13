import type { AtRestCapability, AtRestKey } from './contract.js';
export declare const KEYBLOB_FILE_NAME = "keyblob";
export declare const KEYBLOB_VERSION = 1;
export interface KeyblobSlotWire {
    readonly type: string;
    readonly protectorKeyId?: string;
    readonly wrapped?: string;
}
export interface KeyblobWire {
    readonly version: number;
    readonly keyId: string;
    readonly slots: readonly KeyblobSlotWire[];
}
export declare function keyblobPathFor(configDir: string): string;
export interface LoadKeyblobOptions {
    keyblobPath: string;
    /** static-v1 槽的保护密钥（与字段加密同源的静态下发密钥）。 */
    protectorKey: AtRestKey;
    /** 默认 true：keyblob 不存在时生成新主密钥并原子创建。 */
    createIfMissing?: boolean;
}
/**
 * 读取（并在缺失时惰性创建）keyblob，解封主密钥。同步实现（见 createKeyblobExclusive）。
 *
 * 失败语义：
 * - 文件缺失且不允许创建 → missing-key
 * - 文件存在但无法解析 → invalid-key（保留原文件，不重建）
 * - 无任何可解封槽 → missing-key（保留原文件，不重建）
 * 返回的主密钥副本由调用方负责用后清零。
 */
export declare function loadOrCreateKeyblobMasterKey(options: LoadKeyblobOptions): AtRestCapability<AtRestKey>;
