import { type SensitiveCipherProtectionItem } from '@genie/sandbox-cli/cipher-entry-policy';
export { createSensitiveProtectionMetadata, mergeSensitiveProtectionMetadata, mergeSensitiveProtectionMetadataCandidates, sanitizeSensitiveProtectionMetadata, } from '@genie/sandbox-cli/cipher-entry-policy';
/**
 * 列出历史 v1 ACP 展示条目在 `content` 中可作为还原锚点的命中起点（升序）。
 *
 * - 带记录位置：只看与密文相符的记录位置；
 * - 无位置：全文查找，每处命中都要过 {@link restorableCiphertextMatch}。
 */
export declare function restorableLegacyStarts(content: string, item: SensitiveCipherProtectionItem): number[];
export declare function collectSensitiveProtectionMetadataCandidates(source: unknown): unknown[];
