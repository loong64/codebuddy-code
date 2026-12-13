import { Encryptor } from './crypto-protocol.js';
export declare class SampleEncryptor implements Encryptor {
    encrypt(text: string): Promise<string>;
    decrypt(text: string): Promise<string>;
}
