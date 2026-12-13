export declare const UserinfoProvider: unique symbol;
export interface UserinfoProvider {
    provide(): Promise<Userinfo | undefined>;
}
export interface Userinfo {
    userId: string;
    userName: string;
    userNickname: string;
    token: string;
    enterpriseId?: string;
    enterprise?: string;
}
