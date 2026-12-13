/**
 * MaaS 分账标识（#125729）：客户端直连腾讯云 MaaS（TokenHub / Token Plan）时补齐的 `x-source-*` 字段。
 *
 * 经产品网关的模型请求由服务端按路由结果注入（`services/pkg/client/http` 的 `SourceHeaderValues`），
 * 客户端只覆盖不经网关、直接打到 MaaS 的自定义模型请求；两端字段名与取值必须一致。
 */
export declare const MAAS_SOURCE_CHANNEL_ID_HEADER = "x-source-channel-id";
export declare const MAAS_SOURCE_MODEL_TYPE_HEADER = "x-source-model-type";
export declare const MAAS_SOURCE_CLIENT_TYPE_HEADER = "x-source-client-type";
export declare const MAAS_SOURCE_ENTERPRISE_ID_HEADER = "x-source-enterprise-id";
/** 分账渠道固定值，同时作为企业 ID 的 HMAC key。 */
export declare const MAAS_SOURCE_CHANNEL_ID = "workbuddy-enterprise";
/**
 * 允许携带分账字段的 MaaS 域名白名单（含子域）：国内站 tencentmaas.com / .cn，国际站
 * tencentcloudmaas.com / .tech。白名单之外一律不发，避免第三方据此推测企业规模。
 */
export declare const MAAS_SOURCE_HEADER_DOMAINS: readonly string[];
export type MaasSourceModelType = 'builtin' | 'enterprise-custom' | 'user-custom';
export interface MaasSourceModelMarkers {
    readonly id?: string;
    readonly vendor?: string;
    readonly tags?: readonly string[];
    readonly trustLevel?: string;
}
/** 最终请求 URL 是否命中 MaaS 白名单；仅 HTTPS，非法 URL 不注入。 */
export declare function isMaasSourceHeaderUrl(url: string | URL | undefined): boolean;
/**
 * 模型类型口径（按优先级）：`custom:` / `cmcc:` 前缀 → enterprise-custom；
 * vendor=user、tag 含 custom、`custom-local:` 前缀或 CUSTOM 信任级 → user-custom；其余 builtin。
 */
export declare function resolveMaasSourceModelType(model: MaasSourceModelMarkers | undefined): MaasSourceModelType;
/** 企业 ID 以 HMAC-SHA256（key = 渠道值）上报；个人版（空串 / `personal`）为空串。 */
export declare function hashMaasSourceEnterpriseId(enterpriseId: string | undefined): string;
export interface MaasSourceClientHeaders {
    sourceType?: string;
    clientProduct?: string;
    clientPlatform?: string;
    userAgent?: string;
}
/** 复用服务端 `ResolveSource` 的识别规则，识别不出归 CodingCopilot。 */
export declare function resolveMaasSourceClientType(headers: MaasSourceClientHeaders): string;
/**
 * 按请求的最终 header 补齐四个分账字段：端来源与企业 ID 读同一请求上的
 * User-Agent / X-Client-* / X-Source-Type / X-Enterprise-Id，与网关口径一致。
 * 已存在的同名字段（大小写不敏感）保留原值，不重复添加。
 */
export declare function applyMaasSourceHeaders(headers: Record<string, unknown>, modelType: MaasSourceModelType): void;
