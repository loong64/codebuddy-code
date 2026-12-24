import { type ManagedCipherEntry, type SensitivePlaintextProtectionMetadata } from './cipher-entry-policy.js';
export interface RestoredStreamChunk {
    /** Plaintext consumed by the execution path. */
    content: string;
    /** Ciphertext projection consumed by the conversation UI. */
    displayContent: string;
    sensitiveProtection?: SensitivePlaintextProtectionMetadata;
}
export declare function restoreManagedText(source: string, entries: ReadonlyArray<Readonly<ManagedCipherEntry>>): RestoredStreamChunk;
/**
 * Restores registered variable-format ciphertexts without buffering an entire model response.
 * Only a suffix that can still become one registered ciphertext is retained.
 */
export declare class ManagedCipherStreamRestorer {
    private pending;
    /** 已下发原始密文流的最后至多 2 个字符，供跨 chunk 的左邻上下文判定使用。 */
    private emittedTail;
    private readonly index;
    private readonly ciphertexts;
    constructor(entries: ReadonlyArray<Readonly<ManagedCipherEntry>>);
    push(delta: string): RestoredStreamChunk;
    flush(): RestoredStreamChunk;
    private consume;
}
