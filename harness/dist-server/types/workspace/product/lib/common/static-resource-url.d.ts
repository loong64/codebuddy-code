/**
 * 静态资源下载源 URL 解析（#83869 专享版企业域名下载源切换）。
 *
 * 无状态、无 DI 的纯函数：输入显式为 `{ enterpriseEnabled, endpoint }`，模块自身
 * 不读取 ProductManager / 容器 / 全局状态。workbuddy-server、agent-cli、
 * workbuddy-app、agent-ui、Desktop main 各宿主自行把本层状态映射为 context 后调用，
 * 避免 agent-cli 反向依赖 workbuddy-server。
 *
 * 解析规则（对后端下发形态不敏感）：
 * 1. 开关关闭或 endpoint 无效（saas 模式）→ URL 原样返回（缺省安全，SaaS/私有化零变化）
 * 2. enterprise 模式且 URL 以 `/` 开头（后端下发的相对路径）→ `{endpoint}{url}`
 * 3. enterprise 模式且 URL 为完整 http(s) 地址：
 *    a. host 命中 SaaS 静态资源域名表 → 改写为 `{endpoint}{pathname+search+hash}`
 *       （CDN 鉴权 sign 绑定 uri 不绑定 host，改写后源站验签可通过）；
 *       社区静态资源（`/community/*`）额外在 `community` 前插入 `/static`
 *       （预发社区 CDN 用 `/static/community-static`），与 `/community/*` 社区 API 区分
 *    b. 其他 host（如后端已改写的「私域域名 + /v2/download」预签名 URL）→ 原样返回，
 *       不做二次改写
 * 4. rawUrl 缺失（端侧硬编码场景）→ 调用方传入该资源的 SaaS fallback 完整 URL，
 *    再按上述规则决定是否改写
 */
/** 公版静态 CDN 的默认域名，供静态资源地址和企业换源规则共用。 */
export declare const SAAS_STATIC_RESOURCE_HOST = "static.workbuddy.cn";
/** 静态资源源解析上下文：各宿主按调用时快照组装，不做模块级缓存 */
export interface StaticResourceSourceContext {
    /** 企业下载源开关（ProductFeature.UseEnterpriseDownloadSource 合并后的值） */
    enterpriseEnabled: boolean;
    /** 当前企业 endpoint；未就绪 / 非法时按 saas 模式兜底 */
    endpoint?: string;
}
/**
 * 解析静态资源下载 URL（#83869）。
 *
 * @param rawUrl 后端下发或调用方持有的资源 URL；可为完整 http(s) 地址、`/` 开头的
 *   相对路径或空
 * @param context 静态资源源上下文（调用时快照）
 * @param saasFallback rawUrl 为空时使用的 SaaS 完整 URL（硬编码场景的现状常量）；
 *   传入后同样按 context 决定是否改写
 * @returns 解析后的完整 URL；rawUrl 与 saasFallback 均为空时返回 undefined，
 *   调用方禁止用该结果发起下载请求
 */
export declare function resolveStaticUrl(rawUrl: string | undefined, context: StaticResourceSourceContext, saasFallback?: string): string | undefined;
/**
 * 硬编码场景的静态资源 base URL 解析（#83869）。
 *
 * enterprise 模式下资源固定 path 前缀沿用现状（APISIX 按同路径配置路由）：
 * 专家市场 `/workbuddy/expert-marketplace`、专家资产 `/workbuddy/experts`、
 * 自定义专家 `/workbuddy/custom-expert`、Connector `/connector-plugins-v1`、
 * 技能市场 `/skill-marketplace`、套件市场 `/plugin-marketplace`、本地模型 `/llm`。
 *
 * @param path 以 `/` 开头的资源路径前缀
 * @param context 静态资源源上下文（调用时快照）
 * @param saasFallback 现状 SaaS 硬编码常量（enterprise 关闭 / endpoint 无效时返回）
 */
export declare function resolveEnterprisePath(path: string, context: StaticResourceSourceContext, saasFallback: string): string;
