import { Userinfo, UserinfoProvider } from './userinfo-protocol.js';
export declare class DefaultUserinfoProvider implements UserinfoProvider {
    provide(): Promise<Userinfo | undefined>;
}
