/**
 * 给 stdio MCP transport 挂上「子进程登记 + 生命周期日志」（issue #181522）。
 *
 * 为什么要包一层而不是子类化 SDK 的 `StdioClientTransport`：该构造函数是 lazy binding
 * 的值，模块顶层就 `extends` 会把 MCP SDK 提前拉进启动图。这里改在实例上包装
 * `start` / `close` / `onclose`，只依赖 `pid` getter，不影响既有 lazy 加载时序。
 *
 * 只对 stdio transport 生效：`pid` 为空时不登记也不打日志，HTTP/SSE 走原路径。
 */
import type { Transport } from '@modelcontextprotocol/sdk/shared/transport.js';
export interface TrackStdioProcessLifetimeOptions {
    /** server 名（缓存 key 里的 name），用于日志与 registry 标识。 */
    name?: string;
    /** 实际 spawn 的命令，便于排障时对上插件声明。 */
    command?: string;
    /** 日志出口（调用方传 `m => logger.info(m)`），避免与 DI 的 Logger 类型耦合。 */
    log?: (message: string) => void;
}
/**
 * 包装一个刚创建、尚未 start 的 stdio transport：
 *   - `start` 成功后登记子进程 pid（MCP SDK 在 start 里 spawn）；
 *   - `close` 与子进程退出回调里注销，避免死 pid 留到退出路径上；
 *   - spawn / close / exit 各留一条日志——此前 MCP 子进程全生命周期零日志，
 *     问题只能靠进程树反推（#181522 的可观测性缺口）。
 */
export declare function trackStdioProcessLifetime(transport: Transport, options?: TrackStdioProcessLifetimeOptions): void;
