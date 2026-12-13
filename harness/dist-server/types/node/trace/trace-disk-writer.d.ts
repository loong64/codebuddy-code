/** 仅测试注入的 fs 子集；生产走 fs/promises。 */
export interface TraceDiskFs {
    mkdir(dir: string, options: {
        recursive: true;
    }): Promise<unknown>;
    writeFile(file: string, data: string): Promise<unknown>;
    unlink(file: string): Promise<unknown>;
}
export interface TraceDiskWriterOptions {
    /** 每次取当前 traces 目录（测试会改 CODEBUDDY_CONFIG_DIR）。 */
    resolveDir: () => string;
    log: (level: 'info' | 'warn', message: string) => void;
    /** 仅测试注入；生产走 node:fs/promises。 */
    fs?: TraceDiskFs;
}
export declare class TraceDiskWriter {
    private readonly resolveDir;
    private readonly log;
    private readonly fs;
    private degraded;
    /** 本次熔断期间丢弃的写入批次数，恢复时随日志报出后清零。 */
    private dropped;
    private probeAttempts;
    constructor(options: TraceDiskWriterOptions);
    /**
     * 唯一写入口。
     *
     * 写盘成功返回 true；熔断期间或命中白名单 errno 时丢弃本批并返回 false
     * （调用方据此标记该 trace 未完整落盘）；其余错误原样抛出，不熔断。
     */
    append(write: () => Promise<void>): Promise<boolean>;
    private trip;
    private scheduleProbe;
    private probe;
}
