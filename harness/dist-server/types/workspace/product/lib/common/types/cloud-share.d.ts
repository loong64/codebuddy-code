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
            /** 产物默认存储位置（#160913 方案 G）。与 `enabled` 同层，缺省 = 不管控。 */
            artifactStorage?: RemoteArtifactStorage;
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
            /**
             * 产物导出到本地（#196030）：手机 App / 微信小程序 / 网页端的「保存为本地文件 / 另存为」。
             * 服务端独立开关 `artifact-export-enable` 关闭时整个字段不下发；开启时已叠加资料库可用范围。
             */
            export?: boolean;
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
    /**
     * 产物导出到本地（`externalShare.file.export`，#196030）。只约束网页端 / 移动端；
     * Desktop 的产物本就落在本地，不消费这一项。
     */
    artifactExport: boolean;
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
 * - 产物导出（`file.export`）**不跟**资料库开关走：级联由服务端在下发该字段时完成，见下方注释。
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
/**
 * 为什么**不**把它塞进 `CloudSharePolicy`：
 * - `CloudSharePolicy` 是扁平布尔表，`normalizeCloudSharePolicy` 对每个 key 走 `isEnabled`
 *   （`value !== false`），字符串枚举 `'unified_local'` 会被判成 `true`，值过一次 IPC 就废了；
 * - `isSameCloudSharePolicy` 只比表内的 key，新增项不参与比较 → 管理员改配置后
 *   渲染层的 `setSnapshot` 会提前早退，界面不刷新。
 *
 * 所以这里是独立类型 + 独立的 resolve / normalize / isSame，投影成与 `cloudSharePolicy`
 * **平级**的第二个字段。
 */
/** 管理端下发的产物存储管控。 */
export interface RemoteArtifactStorage {
    /** 管控模式，见 `ArtifactStorageMode`。 */
    mode?: string;
    /** 成员默认值，仅 `member_choice` 且成员未设置过时生效。 */
    memberDefault?: string;
}
/**
 * - `unified_local` / `unified_library`：强制，无视成员自己的设置，设置项置灰；
 * - `member_choice`：成员可改，没设置过时用 `memberDefault`；
 * - `unmanaged`：端侧专用，表示「管理员没有管控」（分区缺失 / 个人账号 / 脏值），按原有逻辑走。
 */
export type ArtifactStorageMode = 'unified_local' | 'unified_library' | 'member_choice' | 'unmanaged';
export type ArtifactStorageLocation = 'local' | 'library';
/** 端侧消费的产物存储策略。 */
export interface ArtifactStoragePolicy {
    mode: ArtifactStorageMode;
    /**
     * 企业指定的成员默认值；`null` = 没下发，调用方退回账号类型默认值
     * （B 端 local / C 端 library）。只在 `mode === 'member_choice'` 时有意义。
     */
    memberDefault: ArtifactStorageLocation | null;
    /**
     * 资料库总开关（= `CloudSharePolicy.library`）。`false` 时资料库整体不可用：
     * 产物只能留本地、设置项整个隐藏，且**优先于** `mode`（`unified_library` 也不能绕过）。
     * 在这里一并解析，避免 4 个消费点各自再 `&&` 一次、漏一个就出 bug。
     */
    libraryAvailable: boolean;
}
/** 不管控（个人账号 / 分区缺失 / 老服务端 / 拉取失败）。 */
export declare const UNMANAGED_ARTIFACT_STORAGE_POLICY: Readonly<ArtifactStoragePolicy>;
/**
 * 解析产品配置顶层 `cloudShare` 为产物存储策略。
 *
 * **fail-open**：分区缺失、`artifactStorage` 缺失、`mode` 不认识，一律 `unmanaged`
 * ——「没下发」只能当成「不管控」，兜底成强制会凭空锁住管理员没锁的设置项。
 *
 * 落到 `unmanaged` 的只有「本就不受管控」的场景：个人账号、IDE / CLI、企业能力总开关关闭、
 * console 回源失败。**资料库范围外的企业成员不在其中** —— 后台会照常下发分区，只是把
 * `library.enabled` 显式置 `false` 并整段省略 `artifactStorage`（服务端 `applyUserScopes`
 * 的不变量，wire 格式由 `user_wedrive_scope_test.go` 逐字节钉住），端侧据此得到
 * `libraryAvailable: false`，设置项与引导卡都会收起，不会与个人账号混淆。
 */
export declare function resolveArtifactStoragePolicy(product: unknown): ArtifactStoragePolicy;
/** 归一化已解析的策略（daemon 投影值经 IPC 传到渲染层 / 独立窗口后使用）。 */
export declare function normalizeArtifactStoragePolicy(value: unknown): ArtifactStoragePolicy;
export declare function isSameArtifactStoragePolicy(a: ArtifactStoragePolicy, b: ArtifactStoragePolicy): boolean;
/** 管理员是否锁定了存储位置（设置项置灰、无视成员设置）。 */
export declare function isArtifactStorageLocked(policy: ArtifactStoragePolicy): boolean;
/**
 * 按企业策略算存储位置；`null` = 企业没有强制，调用方继续走「成员设置 → `memberDefault`
 * → 账号类型默认值」。
 *
 * 优先级（方案 G §三）：资料库总开关 → 强制模式。`libraryAvailable === false` 时恒为
 * `local`，`unified_library` 也不能绕过。
 */
export declare function resolveEnterpriseArtifactStorage(policy: ArtifactStoragePolicy): ArtifactStorageLocation | null;
/**
 * 个人账号（C 端）的新老用户归属（#160913 功能 4）。
 *
 * - `legacy`：功能首次对该身份生效前，本机**已有历史任务** → 默认「本地」。他原本就把产物
 *   当本地文件用，不能因为一次升级就悄悄改存到云上；
 * - `fresh`：本机没有历史任务 → 默认「资料库」，即产品对新用户的期望默认值。
 *
 * **只影响个人账号**：企业成员的默认值由后台 `memberDefault` 下发（方案 G），走不到这一级。
 *
 * 判定由 daemon 做一次并落盘（见 `ArtifactStorageCohortStore`），之后只读标记：
 * 每次现查会让新用户建完第一个任务后翻成 `legacy`，默认值从资料库倒回本地。
 */
export type ArtifactStorageCohort = 'legacy' | 'fresh';
export interface ArtifactStorageDefaultInput {
    /** 企业策略；`unmanaged` = 管理员未管控。 */
    policy: ArtifactStoragePolicy;
    /** 成员显式保存的偏好（`artifactDefaultStorage`）；非 `local` / `library` 一律按「未设置」。 */
    memberPreference: unknown;
    /** 企业版账号（`isEnterpriseEditionAccount`），仅用于最末一级兜底。 */
    isEnterpriseEdition: boolean;
    /**
     * 个人账号的新老归属，仅用于最末一级兜底（企业账号传了也不生效）。
     *
     * `undefined` = 还没判出来（daemon 未回包 / 功能关闭 / 未登录），按 `fresh` 处理，
     * 即保持接这条规则之前的行为。**一次性**决策（引导通知）不许在 `undefined` 时下判断，
     * 必须等值到达，理由同 `useArtifactStoragePolicyResolved`。
     */
    personalCohort?: ArtifactStorageCohort;
}
/**
 * 「产物默认存储位置」的有效值 —— **daemon 建会话快照与设置项展示共用这一份实现**，
 * 两边各写一遍必然会在某次改动后走偏（需求单 §方案 G 明确要求「设置项与新建任务的
 * 有效存储位置须同口径」）。
 *
 * 优先级（需求单 §方案 G 优先级链，自上而下命中即停）：
 * 1. 资料库总开关关 → `local`（`unified_library` 也不能绕过）
 * 2. 管理员强制 `unified_local` / `unified_library` → 对应值，**无视成员设置**
 * 3. 成员显式设置过 → 用成员的值
 * 4. 企业下发的 `memberDefault` → 用它（仅 `member_choice`，见下）
 * 5. 兜底：B 端 `local`；C 端按 `personalCohort`——老用户 `local`、新用户（含未判出）`library`
 *
 * 第 1、2 级由 `resolveEnterpriseArtifactStorage` 给出。
 *
 * ⚠️ 功能开关 `EnableArtifactToLibrary` **不在这里判**：关闭时根本不该走到默认值计算
 * （daemon 侧快照直接为 `null`、渲染侧整行不渲染），放进来会掩盖调用方漏判。
 *
 * ⚠️ `memberDefault` 只在 `mode === 'member_choice'` 时生效（需求单 §方案 G 原文：
 * 「仅在 `member_choice` 且成员未设置时读取 `memberDefault`」）。`unmanaged` 下即便
 * 下发了 `memberDefault` 也忽略 —— `mode` 缺失说明下发不完整，拿一个孤立的
 * `memberDefault` 去猜后台意图不如老实走原账号默认值。
 */
export declare function resolveArtifactStorageDefault(input: ArtifactStorageDefaultInput): ArtifactStorageLocation;
