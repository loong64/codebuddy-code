export declare const AT_REST_READER_GENERATION = 1;
export type AtRestEncryptionMode = 'disabled' | 'required';
/**
 * 全局加密策略，来源是构建开关；与 AtRestEncryptionMode（单个 codec 是否加密）分开维护。
 * 单调阶梯 off < fields < files；策略名是能力等级，
 * 覆盖清单由 SCOPE_MINIMUM_POLICY（及各资源调用点）声明，新增等级时在这里加值、
 * 在 SCOPE_MINIMUM_POLICY 里补行即可。
 */
export type AtRestEncryptionPolicy = 'off' | 'fields' | 'files';
/** 策略全集（SSOT），供各层校验器复用，避免枚举漏同步。 */
export declare const AT_REST_ENCRYPTION_POLICIES: readonly ["off", "fields", "files"];
export declare function isAtRestEncryptionPolicy(value: unknown): value is AtRestEncryptionPolicy;
export type AtRestEncryptionScope = 'field' | 'file' | 'record' | 'stream';
/** 阶梯比较：策略是否达到指定最低等级（供迁移行为等非-scope 门槛使用）。 */
export declare function atRestPolicyAtLeast(policy: AtRestEncryptionPolicy, minimum: AtRestEncryptionPolicy): boolean;
export declare function resolveAtRestEncryptionMode(policy: AtRestEncryptionPolicy, scope: AtRestEncryptionScope): AtRestEncryptionMode;
export type AtRestProtectionScheme = 'sym-v1' | 'asym-v1';
export type AtRestFailureCategory = 'missing-key' | 'invalid-key' | 'safe-storage' | 'transport' | 'timeout' | 'mode-mismatch' | 'integrity' | 'unsupported' | 'lock' | 'io' | 'unknown';
export type AtRestCapability<T> = {
    status: 'available';
    value: T;
} | {
    status: 'unavailable';
    category: AtRestFailureCategory;
};
export interface AtRestCryptoContext {
    purpose: string;
    resourceId: string;
}
export interface AtRestFieldContext extends AtRestCryptoContext {
    fieldPath: string;
}
export interface AtRestKey {
    keyId: string;
    key: Uint8Array;
}
export interface AtRestDeveloperPublicKey {
    alg: 'RSA-OAEP-256';
    id: string;
    keyDer: Uint8Array;
}
export interface AtRestAsymmetricKeyMaterial {
    userKey: AtRestKey;
    developerPublicKey: AtRestDeveloperPublicKey;
}
/**
 * sym-v1 只认证密文自身可重建的字段（framing/sequence/final），因此一段 sym-v1
 * 密文不依赖任何调用点信息即可解开。purpose/resourceId/fieldPath 仅供 asym-v1
 * 使用——它们明文写在 asym envelope 里，读取时与调用方声明比对。
 */
export interface AuthenticatedContext {
    framing: 'file' | 'field' | 'record' | 'stream';
    purpose?: string;
    resourceId?: string;
    fieldPath?: string;
    sequence?: bigint;
    final?: boolean;
}
