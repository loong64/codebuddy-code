/**
 * 企业「云端与分享」策略下发契约（issue #161978）。
 *
 * 放在 @genie/product 以便 workbuddy-server（daemon）、渲染层与 agent-cli 共用同一真值来源，
 * 与 security-center.ts / ai-asset-security.ts 的定位一致。契约文档见
 * `docs/workbuddy/cloud-share-v3-config-contract.md`。
 *
 * ⚠️ 本分区挂在 /v3/config **顶层**（与 productFeatures / clientSecurity 同级）：
 * - 不进 `productFeatures`：那里会被本地 product.json 打底、被 unleash / TAB 实验覆盖，企业策略不能被改写；
 * - 不进 `clientSecurity.config`：`translateRemoteSecurityCenter` 见到分区 key 即判托管，会把整个安全中心锁成只读。
 *
 * 服务端应下发**联动后的生效值**（如 `file.link` 已叠加资料库可用范围）。端侧解析时再按层级叠加一次
 * 资料库开关（`library.enabled` → 三个数据源、对话分享、发送链接、转发到团队），服务端只下发原值时也不会漏收。
 * 应用级开关（腾讯文档 / 乐享 / 网盘）不在本分区：应用级关闭只影响身份校验，端侧不收入口。
 *
 * 服务端只下发、不拦截请求，也不返回能力关闭错误码（曾规划的 10123 已随后端拦截层一并删除），
 * 端侧按本策略收起入口是唯一的管控点。
 */
/** /v3/config 顶层下发的「云端与分享」企业策略。 */
export interface RemoteCloudShare {
    /** 固定 "enterprise"。 */
    source?: string;
    /** 管理端配置版本号，仅供排障比对，端侧不消费。 */
    policyVersion?: string;
    config?: RemoteCloudShareConfig;
}
export interface RemoteCloudShareConfig {
    /** 端内上云。 */
    cloudSpace?: {
        library?: {
            /** 资料库（成员级可用范围）。关闭时资料库整体、三个数据源与三个链接分享项一并视为关闭。 */
            enabled?: boolean;
            sources?: {
                /** 腾讯网盘数据源（存量键名，不是「资料库」本身）。 */
                library?: boolean;
                /** 乐享。 */
                lexiang?: boolean;
                /** 腾讯文档。 */
                docs?: boolean;
            };
        };
        /** 企业微信微盘。 */
        wedrive?: boolean;
    };
    /** 发给外部。 */
    externalShare?: {
        /** 对话分享入口。 */
        chat?: boolean;
        file?: {
            /** 发送链接（已叠加资料库）。 */
            link?: boolean;
            /** 转发到团队（已叠加资料库）。 */
            teamForward?: boolean;
        };
    };
}
/** 端侧消费的「云端与分享」策略：每项 `true` = 可用。 */
export interface CloudSharePolicy {
    /** 资料库整体（`library.enabled`）：资料库的导航、上传、选文件、搜索、频道 tab 等。 */
    library: boolean;
    /** 腾讯网盘数据源（`library.enabled && sources.library`）：「我的云端网盘」与腾讯网盘连接器。 */
    netdrive: boolean;
    lexiang: boolean;
    docs: boolean;
    wedrive: boolean;
    chatShare: boolean;
    linkShare: boolean;
    teamForward: boolean;
}
export declare const ALL_ENABLED_CLOUD_SHARE_POLICY: Readonly<CloudSharePolicy>;
/**
 * 解析产品配置顶层 `cloudShare` 为端侧策略。
 *
 * 联动（与原型层级一致，应用级开关不参与）：
 * - 资料库开关 `library.enabled` 关 → 资料库整体与腾讯网盘 / 乐享 / 文档三个数据源都关；
 * - 资料库开关 `library.enabled` 关 → 对话分享、发送链接、转发到团队也关（链接分享都要先上传到资料库）。
 *   这三项不跟 `sources.library`（腾讯网盘数据源）走：与服务端 capabilitygate 口径一致。
 * - `sources.library` 只收腾讯网盘入口（`netdrive`），不影响资料库整体（`library`）。
 *
 * **fail-open**：分区缺失（个人版 / 老服务端 / 总开关关 / console 失败）、子段缺失、值非布尔，
 * 一律视为开启——兜底成关闭会凭空收起管理员没关的入口，用户也无法自救。
 */
export declare function resolveCloudSharePolicy(product: unknown): CloudSharePolicy;
/**
 * 归一化已解析的策略（daemon 投影值经 IPC 传到渲染层 / 独立窗口后使用）。
 * 缺字段 / 脏值同样按开启处理。
 */
export declare function normalizeCloudSharePolicy(value: unknown): CloudSharePolicy;
export declare function isSameCloudSharePolicy(a: CloudSharePolicy, b: CloudSharePolicy): boolean;
/** 按已解析的策略算出被关闭的连接器 id；全部开启时为空集。 */
export declare function resolveCloudShareDeniedConnectorIds(policy: CloudSharePolicy): ReadonlySet<string>;
