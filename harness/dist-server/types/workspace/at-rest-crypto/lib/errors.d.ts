export declare class AtRestCryptoError extends Error {
    readonly code: string;
    constructor(message: string, code: string, options?: ErrorOptions);
}
export declare class CryptoUnavailableError extends AtRestCryptoError {
    constructor(message: string, code?: string, options?: ErrorOptions);
}
export declare class KeyPayloadParseError extends CryptoUnavailableError {
    constructor(message: string, code: string, options?: ErrorOptions);
}
export declare class IntegrityError extends AtRestCryptoError {
    constructor(message: string, options?: ErrorOptions);
}
export declare class UnsupportedCiphertextError extends AtRestCryptoError {
    constructor(message: string, options?: ErrorOptions);
}
export declare class KeyMismatchError extends AtRestCryptoError {
    readonly declaredKeyId: string;
    constructor(declaredKeyId: string);
}
export declare class PayloadTooLargeError extends AtRestCryptoError {
    constructor(message: string);
}
