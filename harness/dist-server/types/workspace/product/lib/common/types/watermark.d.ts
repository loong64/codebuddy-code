/**
 * 企业「水印管控」策略下发契约（issue #194485，先做明水印）。
 *
 * 放在 @genie/product 以便 workbuddy-server（daemon）与渲染层共用同一真值来源，定位同 cloud-share.ts。
 *
 * 本分区挂在 /v3/config **顶层**（与 productFeatures / clientSecurity / cloudShare 同级），由 copilot
 * 按当前成员调用 console 的 `DecideWatermark` 合并得出，结构与 console 内部接口
 * `GET /internal/watermark/effective` 的响应一致：
 * - 不进 `productFeatures`：那里会被本地 product.json 打底、被实验覆盖，企业策略不能被改写；
 * - 不进 `clientSecurity.config`：分区 key 一出现就会让整个安全中心被判为托管而锁死。
 *
 * 身份字段（姓名 / 部门 / 工号 / 手机号后四位）由服务端按成员解析好放在 `values`：客户端账号信息里
 * 没有部门名、工号与手机号。时间戳由渲染端生成，不在 `values` 内。
 *
 * **缺省 = 不展示**：分区缺失（个人版 / 老服务端 / 未开启 / console 失败）、`allowed` 不为 true、
 * 脏值一律视为不展示。远端配置有按账号的本地缓存，拉取失败时沿用上次成功的值（stale 优先）。
 */
/** 水印渠道：在线页面 / 下载文件。 */
export type WatermarkChannel = 'online_page' | 'download_file';
/** 水印信息项，展示顺序即本数组顺序。 */
export type WatermarkInfoField = 'name' | 'department' | 'employee_no' | 'phone_last4' | 'timestamp';
export type WatermarkDensity = 'sparse' | 'medium' | 'dense';
/** 生效端。 */
export type WatermarkPlatform = 'wb_client' | 'cb_client' | 'wb_web' | 'wb_app' | 'wb_miniapp';
/** /v3/config 顶层下发的水印策略（字段均可缺省，端侧按缺省兜底）。 */
export interface RemoteWatermark {
    /** 当前成员是否命中下发策略（服务端已按「允许所有 / 限定 / 屏蔽 / 禁止所有」判定）。 */
    allowed?: boolean;
    /** 策略模式原值，仅供排障。 */
    policyMode?: string;
    channels?: string[];
    infoFields?: string[];
    values?: {
        name?: string;
        department?: string;
        employeeNo?: string;
        phoneLast4?: string;
    };
    style?: {
        density?: string;
        /** 0–100，0 = 浅、100 = 深。 */
        color?: number;
        /** 0–100。 */
        size?: number;
        /** -90 ~ 90，单位度。 */
        angle?: number;
    };
    platforms?: string[];
    /** 管理端配置版本号，仅供排障比对。 */
    version?: number;
}
/** 端侧消费的水印样式（已校验、已填默认值）。 */
export interface WatermarkStyle {
    density: WatermarkDensity;
    color: number;
    size: number;
    angle: number;
}
/** 端侧消费的水印策略：`enabled=false` 时其余字段无意义。 */
export interface WatermarkPolicy {
    /** 在本端、在线页面渠道是否展示水印。 */
    enabled: boolean;
    /** 下载文件渠道是否需要嵌水印（本期端上不消费，先随策略透出）。 */
    downloadFile: boolean;
    /** 已按 `infoFields` 顺序筛好的身份文本（不含时间戳），空值已剔除。 */
    texts: readonly string[];
    /** 是否追加时间戳一行。 */
    timestamp: boolean;
    style: Readonly<WatermarkStyle>;
}
export declare const DEFAULT_WATERMARK_STYLE: Readonly<WatermarkStyle>;
export declare const DISABLED_WATERMARK_POLICY: Readonly<WatermarkPolicy>;
/**
 * 解析产品配置顶层 `watermark` 为本端的水印策略。
 *
 * 展示条件：`allowed === true`、`platforms` 含本端、`channels` 含 `online_page`，且至少有一项可展示的内容。
 * `platforms` 缺省时不按端过滤（服务端已按 UA 过滤时可不下发）。
 */
export declare function resolveWatermarkPolicy(product: unknown, platform?: WatermarkPlatform): WatermarkPolicy;
/** 归一化已解析的策略（daemon 投影值经 IPC 传到渲染层 / 独立窗口后使用）。缺字段 / 脏值按不展示处理。 */
export declare function normalizeWatermarkPolicy(value: unknown): WatermarkPolicy;
export declare function isSameWatermarkPolicy(a: WatermarkPolicy, b: WatermarkPolicy): boolean;
