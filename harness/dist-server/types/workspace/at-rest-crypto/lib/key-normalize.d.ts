import type { AtRestCapability, AtRestDeveloperPublicKey, AtRestKey } from './contract.js';
export interface AtRestBuildKeyMaterial {
    symmetricKey: AtRestKey;
    developerPublicKey: AtRestDeveloperPublicKey;
}
export interface AtRestBuildKeyCapabilities {
    symmetric: AtRestCapability<AtRestKey>;
    developerPublicKey: AtRestCapability<AtRestDeveloperPublicKey>;
}
export declare function deriveAtRestKeyId(key: Uint8Array): string;
export declare function normalizeAtRestKeyPayload(rawPayload: string): AtRestKey;
export declare function normalizeAtRestDeveloperPublicKey(value: unknown): AtRestDeveloperPublicKey;
export declare function normalizeAtRestBuildKeyPayload(rawPayload: string): AtRestBuildKeyMaterial;
export declare function normalizeAtRestBuildKeyCapabilities(rawPayload: string): AtRestBuildKeyCapabilities;
