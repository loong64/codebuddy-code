export declare const Encryptor: unique symbol;
export interface Encryptor {
    encrypt(text: string): Promise<string>;
    decrypt(text: string): Promise<string>;
}
