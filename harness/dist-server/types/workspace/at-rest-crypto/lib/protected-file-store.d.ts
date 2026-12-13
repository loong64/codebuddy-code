import type { AtRestAsymmetricKeyMaterial, AtRestCryptoContext, AtRestEncryptionMode, AtRestKey } from './contract.js';
export interface FileCodec<T> {
    encode(value: T): Buffer;
    decode(bytes: Buffer): T;
}
export type ProtectedFileUpdater<T> = (current: T | undefined) => T | undefined | Promise<T | undefined>;
export type WithFileLock = <T>(filePath: string, action: () => Promise<T>) => Promise<T>;
export interface ProtectedFileStoreOptions {
    mode: AtRestEncryptionMode;
    legacyReadPolicy: 'never' | 'prefer-protected';
    key?: AtRestKey;
    protection?: 'standard' | 'advanced';
    asymmetricKeyMaterial?: AtRestAsymmetricKeyMaterial;
    protectedRoot: string;
    withFileLock: WithFileLock;
    onMigrationFailed?: (filePath: string, error: unknown) => void;
    onUnavailable?: (event: ProtectedFileStoreUnavailableEvent) => void;
    shouldMigrateLegacy?: (filePath: string) => boolean | Promise<boolean>;
    fsyncDirectory?: (directoryPath: string) => Promise<void>;
}
export interface ProtectedFileStoreUnavailableEvent {
    filePath: string;
    operation: 'write';
    fallback: 'plaintext' | 'preserved-ciphertext';
    error: unknown;
}
export declare class ProtectedFileStore {
    private readonly codec;
    private readonly legacyReadPolicy;
    private readonly mode;
    private readonly onMigrationFailed;
    private readonly onUnavailable;
    private readonly protectedRoot;
    private readonly shouldMigrateLegacy;
    private readonly syncDirectory;
    private readonly withFileLock;
    constructor(options: ProtectedFileStoreOptions);
    read<T>(filePath: string, context: AtRestCryptoContext | undefined, codec: FileCodec<T>): Promise<T>;
    writeIfMissing<T>(filePath: string, context: AtRestCryptoContext | undefined, codec: FileCodec<T>, value: T): Promise<boolean>;
    update<T>(filePath: string, context: AtRestCryptoContext | undefined, codec: FileCodec<T>, updater: ProtectedFileUpdater<T>): Promise<boolean>;
    private decodeDiskBytes;
    write<T>(filePath: string, context: AtRestCryptoContext | undefined, codec: FileCodec<T>, value: T, options?: {
        beforeCommit?: () => void | Promise<void>;
    }): Promise<void>;
    dispose(): void;
    private rewrite;
    private writeUnlocked;
    private writeEncryptedUnlocked;
    private assertWithinRoot;
    private assertCiphertextReadableAtPath;
    private classifyCurrentPath;
    private stillPlaintextOrMissing;
    private reportUnavailable;
    private commit;
}
