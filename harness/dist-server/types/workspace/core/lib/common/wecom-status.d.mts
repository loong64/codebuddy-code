/**
 * 企业是否为企微来源的状态（来自 `/console/accounts` 和 `/console/account` 的 `wecomStatus`）。
 * - `wecom`：确认为企微来源企业；
 * - `non_wecom`：明确非企微来源（含个人版与非企微企业）；
 * - `unknown` / 缺省：服务端查询失败或旧后端未下发，端侧按 fail-open 照旧尝试换票。
 */
export type WecomStatus = 'wecom' | 'non_wecom' | 'unknown';
/** 校验账号接口的企微来源标识，未知枚举或非字符串按未下发处理。 */
export declare function normalizeWecomStatus(value: unknown): WecomStatus | undefined;
