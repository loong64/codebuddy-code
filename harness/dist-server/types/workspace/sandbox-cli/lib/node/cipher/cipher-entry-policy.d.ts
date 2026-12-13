export interface ManagedCipherEntry {
    id: string;
    plaintext: string;
    cipher: string;
    enabled: boolean;
    decidedBy?: 'ai';
}
/** Replace registered ciphertexts once, without rescanning inserted plaintext. */
export declare function replaceKnownStrings(source: string, replacements: ReadonlyMap<string, string>): string;
export interface SensitiveCipherProtectionItem {
    ciphertext: string;
    plaintext?: string;
    protectionId?: string;
    ruleNames?: string[];
    decidedBy?: 'ai';
}
export interface SensitiveCipherProtectionMetadata {
    version: 1;
    items: SensitiveCipherProtectionItem[];
}
export interface SensitivePlaintextProtectionItem {
    start: number;
    end: number;
    ciphertext?: string;
    protectionId?: string;
    ruleNames?: string[];
    decidedBy?: 'ai';
}
export interface SensitivePlaintextProtectionMetadata {
    version: 2;
    items: SensitivePlaintextProtectionItem[];
}
export type SensitiveProtectionItem = SensitiveCipherProtectionItem | SensitivePlaintextProtectionItem;
export type SensitiveProtectionMetadata = SensitiveCipherProtectionMetadata | SensitivePlaintextProtectionMetadata;
export declare function sanitizeSensitiveProtectionMetadata(content: string, candidate: unknown): SensitiveProtectionMetadata | undefined;
/** Merge same-version sidebands. A runtime plaintext range wins over persisted ciphertext metadata. */
export declare function mergeSensitiveProtectionMetadataCandidates(...candidates: unknown[]): SensitiveProtectionMetadata | undefined;
export declare function createSensitiveProtectionMetadata(content: string, entries: ReadonlyArray<Readonly<ManagedCipherEntry>>, ruleNames?: readonly string[]): SensitiveCipherProtectionMetadata | undefined;
export declare function mergeSensitiveProtectionMetadata(content: string, ...candidates: unknown[]): SensitiveProtectionMetadata | undefined;
/** Validate Center-issued entries before they enter a sensitive-content restore path. */
export declare function buildManagedCipherEntryIndex<T extends ManagedCipherEntry = ManagedCipherEntry>(expectedKeys: ReadonlySet<string> | undefined, entries: unknown, key: 'cipher' | 'plaintext'): Map<string, Readonly<T>> | undefined;
