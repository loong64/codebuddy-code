import type { AtRestAsymmetricKeyMaterial, AtRestCryptoContext, AtRestEncryptionMode, AtRestKey } from './contract.js';
export interface ProtectedWholeFileCodecOptions {
    mode: AtRestEncryptionMode;
    key?: AtRestKey;
    protection?: 'standard' | 'advanced';
    asymmetricKeyMaterial?: AtRestAsymmetricKeyMaterial;
}
export interface WholeFileDecodeResult {
    plaintext: Buffer;
    source: 'legacy' | 'WBEF1' | 'WBEA1';
    needsRewrite: boolean;
}
export declare class ProtectedWholeFileCodec {
    private readonly asymmetricKeyMaterial;
    private readonly crypto;
    private readonly mode;
    private readonly protection;
    constructor(options: ProtectedWholeFileCodecOptions);
    decode(bytes: Buffer, context?: AtRestCryptoContext): WholeFileDecodeResult;
    encode(plaintext: Buffer, context?: AtRestCryptoContext): Buffer;
    dispose(): void;
    private requireCrypto;
    private requireAsymmetricKeyMaterial;
    private requireAdvancedContext;
}
