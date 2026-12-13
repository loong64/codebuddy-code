/**
 * 把调用端写进 W3C baggage（Issue #206267）。
 *
 * 下游 MCP server 需要区分 PC / 移动端 / Web / 小程序。agent-cli 会把每轮的
 * baggage 带进 `tools/call` 的 `_meta`，所以这里在 turn 入口补一个低基数键，
 * 下游从 `params._meta.baggage` 读取即可；不新增自定义 HTTP header。
 */
export declare const BAGGAGE_KEY_CLIENT_PLATFORM = "workbuddy.client_platform";
export type ClientPlatform = 'pc' | 'mobile' | 'web' | 'miniapp';
/**
 * 从沙箱 env 解析调用端。agentserver 按会话来源注入
 * `CLIENT_INFO_IDE_TYPE` / `CLIENT_INFO_PLATFORM`，其余场景（桌面本地）按 PC 处理。
 */
export declare function resolveClientPlatform(env?: NodeJS.ProcessEnv): ClientPlatform;
/**
 * 装配到进程级轮次默认值：ACP / stream-json / print 的所有轮次都会带上调用端。
 */
export declare function installClientPlatformBaggage(): void;
