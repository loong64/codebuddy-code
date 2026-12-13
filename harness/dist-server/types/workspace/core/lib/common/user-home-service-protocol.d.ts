export declare const UserHomeService: unique symbol;
export interface UserHomeService {
    /** 用户 Downloads 目录 */
    get downloadsPath(): string;
}
