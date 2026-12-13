/**
 * QA 开关：不改系统 DNS / hosts，也能模拟「LocalDNS 挂了 / 解析到死 IP」。
 *
 * 优先级：`WORKBUDDY_FAILOVER_TEST_DNS` > `failover-test.json`。
 * 正式用户不会带这些标记；不允许写入任意 IP。
 */
export declare const ADDRESS_TEST_DEAD_IP = "127.0.0.1";
export declare const ADDRESS_TEST_DNS_ENV = "WORKBUDDY_FAILOVER_TEST_DNS";
export declare const ADDRESS_TEST_FILE_NAME = "failover-test.json";
export type AddressTestDnsMode = 'empty' | 'dead';
export interface AddressTestSwitch {
    dns?: AddressTestDnsMode;
    enableFallback: boolean;
    /** 把 127.0.0.1 插到候选队首，用来逼出 origin replay / COS 换 IP。 */
    pinDeadFirst: boolean;
}
export declare function getAddressTestSwitchPath(): string;
export declare function readAddressTestSwitch(): AddressTestSwitch;
export declare function applyAddressTestDns(local: readonly string[], dns?: AddressTestDnsMode): string[];
export declare function resetAddressTestSwitchForTests(): void;
