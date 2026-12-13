import { type AtRestAsymmetricKeyMaterial, type AtRestDeveloperPublicKey, type AtRestEncryptionPolicy, type AtRestFailureCategory, type AtRestKey } from './contract.js';
type AtRestSymmetricCapability = {
    symmetricKey: AtRestKey;
    symmetricUnavailable?: undefined;
} | {
    symmetricKey?: undefined;
    symmetricUnavailable: AtRestFailureCategory;
};
type AtRestAsymmetricCapability = {
    userKey: AtRestKey;
    developerPublicKey: AtRestDeveloperPublicKey;
    asymmetricUnavailable?: undefined;
} | {
    userKey?: undefined;
    developerPublicKey?: undefined;
    asymmetricUnavailable: AtRestFailureCategory;
};
export type AtRestEncryptionBootstrap = {
    policy: AtRestEncryptionPolicy;
} & AtRestSymmetricCapability & AtRestAsymmetricCapability;
export interface AtRestFullyAvailableBootstrap {
    policy: 'fields';
    symmetricKey: AtRestKey;
    symmetricUnavailable?: undefined;
    userKey: AtRestKey;
    developerPublicKey: AtRestDeveloperPublicKey;
    asymmetricUnavailable?: undefined;
}
interface AtRestKeyWire {
    keyId: string;
    keyBase64: string;
}
interface AtRestDeveloperPublicKeyWire {
    alg: 'RSA-OAEP-256';
    id: string;
    keyDerBase64: string;
}
export type AtRestEncryptionBootstrapWire = {
    version: 1;
    policy: AtRestEncryptionPolicy;
} & ({
    symmetricKey: AtRestKeyWire;
    symmetricUnavailable?: undefined;
} | {
    symmetricKey?: undefined;
    symmetricUnavailable: AtRestFailureCategory;
}) & ({
    userKey: AtRestKeyWire;
    developerPublicKey: AtRestDeveloperPublicKeyWire;
    asymmetricUnavailable?: undefined;
} | {
    userKey?: undefined;
    developerPublicKey?: undefined;
    asymmetricUnavailable: AtRestFailureCategory;
});
export declare function encodeAtRestEncryptionBootstrap(bootstrap: AtRestEncryptionBootstrap): AtRestEncryptionBootstrapWire;
export declare function decodeAtRestEncryptionBootstrap(value: unknown): AtRestEncryptionBootstrap;
export declare function cloneAtRestEncryptionBootstrap(bootstrap: AtRestEncryptionBootstrap): AtRestEncryptionBootstrap;
export declare function createUnavailableAtRestEncryptionBootstrap(policy: AtRestEncryptionPolicy, category: AtRestFailureCategory): AtRestEncryptionBootstrap;
export declare function getAtRestAsymmetricKeyMaterial(bootstrap: AtRestEncryptionBootstrap): AtRestAsymmetricKeyMaterial | undefined;
export declare function disposeAtRestEncryptionBootstrap(bootstrap: AtRestEncryptionBootstrap): void;
export {};
