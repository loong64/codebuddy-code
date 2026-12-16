/**
 * 泳道（全链路灰度）染色头的中立载体。
 *
 * 与同目录 product-endpoint-http-interceptor 的 endpoint override 同款范式：
 * 本包只定义 hook 与契约，desktop main/daemon 注入实际 resolver。
 */
export declare const LANE_HEADER_NAME = "X-Qcloud-Env-Id";
/**
 * 跨进程泳道载体。desktop `LANE_ENV_VAR`、IM 扩展 `WB_LANE_ENV_VAR` 与此同名，须同步。
 *
 * `setProductLaneOverride` 是进程内单例，打包后 main / daemon 各自一份；
 * 某一份没注入时，HTTP 出口仍能从本环境变量读到泳道。
 */
export declare const LANE_ENV_VAR = "WB_LANE_ENV_ID";
export declare function isValidLaneId(value: unknown): value is string;
export interface ProductLaneOverride {
    /** 返回当前泳道标识，undefined 表示不染色。 */
    resolve(): string | undefined;
}
export declare function setProductLaneOverride(override: ProductLaneOverride): void;
export declare function getProductLaneOverride(): ProductLaneOverride;
/**
 * 当前请求该带的泳道。进程内 override 优先；没注入或值非法时回退到 `WB_LANE_ENV_ID`。
 */
export declare function resolveActiveLaneId(): string | undefined;
/**
 * 请求最终是否落在 base origin 上——只有这样才允许染色，内部 header 不下发第三方。
 *
 * 用 `new URL(url, base)` 解析而非判前缀：相对路径（`/v2/foo`）、协议相对
 * （`//cos.com/x`）、绝对 URL 三种形态都要判对，前两种靠字符串匹配会漏。
 * 任一侧非法或 base 缺失时返回 false，保守不染色。
 */
export declare function resolvesToBaseOrigin(url: string | undefined, baseUrl: string | undefined): boolean;
/**
 * 就地写入泳道头。未开泳道、目标非自家 origin、调用方已自带该头时都不动。
 * 泳道取值见 {@link resolveActiveLaneId}：override 没有合法值时回退环境变量。
 *
 * 各注入点共用本函数，避免「某条链路漏判第三方」。
 */
export declare function applyLaneHeader(headers: Record<string, unknown>, url: string | undefined, baseUrl: string | undefined): void;
export { isOfficialStagingEndpoint, isOfficialStagingHost } from '../../../staging-env/lib/index.js';
