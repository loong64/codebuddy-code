/**
 * 业务 API 401 不应触发登出 / 续期的路径白名单。零依赖，供 RestOperations 拦截器与
 * daemon runtime-http 共用，保证两条 HTTP 出口对「哪些 401 不代表会话失效」口径一致（issue #140485）。
 */
export declare const TOKEN_REFRESH_PATH_PATTERN: RegExp;
/** 从 request url 抽出 path：绝对 URL 取 pathname，相对路径取 `?` 之前部分；解析失败返回 undefined。 */
export declare function extractAuthRequestPath(url?: string): string | undefined;
/** url path 是否命中白名单（精确匹配，不做子串匹配）；解析失败保守返回 false。 */
export declare function isLogoutBypassPath(url?: string): boolean;
