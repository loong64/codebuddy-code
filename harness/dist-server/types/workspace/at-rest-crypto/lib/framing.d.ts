export declare const SUITE_AES_256_GCM_V1 = 1;
export declare const MIN_ACCEPTED_SUITE = 1;
export declare const MAX_ENVELOPE_BYTES: number;
export interface ParsedCipherEnvelope {
    suite: number;
    keyId: string;
    nonce: Buffer;
    authTag: Buffer;
    ciphertext: Buffer;
}
export declare function classifyWholeFileBytes(bytes: Buffer): 'legacy' | 'WBEF1' | 'WBEA1';
export declare function parseCanonicalSequence(value: string): bigint;
export declare function parseSupportedEnvelope(envelopeBytes: Buffer): ParsedCipherEnvelope;
