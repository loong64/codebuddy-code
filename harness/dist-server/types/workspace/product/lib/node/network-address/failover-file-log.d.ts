export type NetworkFailoverLogWriter = (line: string) => void;
/** 单文件体积上限（10MB，对齐 daemon.log，#150710），超出后轮转为 network-failover.old.jsonl。 */
export declare const MAX_NETWORK_FAILOVER_LOG_BYTES: number;
export declare function getNetworkFailoverLogPath(): string;
export declare function getRotatedNetworkFailoverLogPath(): string;
export declare function setNetworkFailoverFileLogWriterForTests(next?: NetworkFailoverLogWriter): void;
export declare function setNetworkFailoverMaxFileBytesForTests(next?: number): void;
export declare function flushNetworkFailoverLogForTests(): Promise<void>;
/**
 * 容灾决策落盘。daemon 的 console.info 会被 stdio guard 转到 stderr，进不了
 * daemon.log；这里单独写 JSONL，避免复测时只能靠推断。
 */
export declare function logNetworkFailover(event: Record<string, unknown>): void;
