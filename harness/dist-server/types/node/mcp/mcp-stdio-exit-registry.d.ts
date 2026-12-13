/** 登记一个已启动的 stdio MCP server 子进程。重复登记同一 pid 只更新标识。 */
export declare function registerMcpStdioProcess(pid: number | null | undefined, label: string): void;
/** 子进程已退出 / transport 已关闭时摘除登记，避免死 pid 留在退出路径上。 */
export declare function unregisterMcpStdioProcess(pid: number | null | undefined): void;
/** 当前登记的 pid（测试与诊断用，返回快照）。 */
export declare function getRegisteredMcpStdioProcesses(): Array<{
    pid: number;
    label: string;
}>;
/**
 * 同步回收全部已登记的 stdio MCP server 子进程。必须在 `process.exit` 之前调用——
 * 这是退出链路上唯一确定会执行到的清理点（`process.ts` 的 `_exitWrapped`）。
 * 同步、无 await，避免让出 event loop 被 doStartup 的同步 exit 抢跑。
 *
 * 返回实际发出终止请求的进程数。
 */
export declare function killAllMcpStdioProcessesSync(): number;
