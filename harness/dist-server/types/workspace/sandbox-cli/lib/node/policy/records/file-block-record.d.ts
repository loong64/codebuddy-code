import type { JsonValue } from '../../../common/protocol.generated.js';
import { FORBIDDEN_PROGRAM_BLOCK_REASON } from '../attribution/sandbox-attribution.js';
export type FileBlockReason = typeof FORBIDDEN_PROGRAM_BLOCK_REASON | 'path_changed';
export interface FileBlockRecord {
    path: string;
    actionMask: number;
    source: string;
    options: string[];
    command?: string;
    raw?: JsonValue;
    reason?: FileBlockReason;
}
/**
 * 文件块跨源去重用的路径键。
 *
 * 刻意保持窄语义：Windows/UNC 归一并折大小写，POSIX 保留大小写，只还原
 * `/private/{tmp,var,etc}` 别名。**不要**换成
 * `@genie/sandbox-cli/file-path-policy` 的 `normaliseMacOSFileSubject`——那个
 * 面向规则匹配，会把任意 `/Users/<user>` 折成 `~` 并整体小写，用作去重键会把
 * 不同用户（`/Users/alice/x` 与 `/Users/bob/x`）和大小写敏感卷上的不同文件
 * 误判为同一条裁决。
 * 含 `..` 时不折叠路径，避免跨越符号链接后把不同目标当作同一份证据。
 */
export declare function normalizeFileBlockPath(value: string): string;
