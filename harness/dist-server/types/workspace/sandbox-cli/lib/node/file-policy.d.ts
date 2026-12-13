import { type FilePolicyRule, type FileRuleAction, type FileRuleOperation } from '../common/file-policy.js';
export interface FilePolicyRuntimeFacts {
    defaultRules: readonly FilePolicyRule[];
    /** 配置全部来自系统预设；完整默认内容可保留跨版本的原有顺序。 */
    presetOnly?: boolean;
    platform: NodeJS.Platform;
    homeDir: string;
    workspacePath: string;
    /** Product-specific paths are supplied by the host, not discovered through agent-cli. */
    writableDirectories?: readonly string[];
    protectedRules?: readonly FilePolicyRule[];
    readOnlyRuntimeDirectories?: readonly string[];
    /** Whether modify backup was successfully enabled for the native session. */
    modifyBackupEnabled?: boolean;
    /** Whether the generated catch-all rule should allow deletion. */
    allowDeleteFallback?: boolean;
    /** Per-delete action for the generated fallback; takes precedence over the legacy boolean. */
    deleteFallbackAction?: FileRuleAction;
    /**
     * Write action for the generated fallback; allow when omitted. `ask` limits writes to the
     * explicitly allowed directories (workspace, temp, caches): every other write needs approval.
     */
    writeFallbackAction?: FileRuleAction;
    isDirectory?: (filePath: string) => boolean;
}
export declare function expandFilePolicyPath(rulePath: string, facts: Pick<FilePolicyRuntimeFacts, 'platform' | 'homeDir' | 'workspacePath'>): string;
/** Compile configuration only. No permission matching, approval or IPC occurs here. */
export declare function buildFileRules(configuredRules: readonly FilePolicyRule[] | undefined, facts: FilePolicyRuntimeFacts): FilePolicyRule[];
/** 会话目录批准：目录内（含子目录）指定操作由 ask 转为 allow。directory 须为真实绝对路径。 */
export interface FileDirectoryApproval {
    directory: string;
    operation: FileRuleOperation;
}
/** 会话文件或目录批准：具体文件仅在当前 live worker 会话内生效。 */
export type FileSessionApproval = (FileDirectoryApproval & {
    file?: never;
}) | {
    file: string;
    directory?: never;
    operation: FileRuleOperation;
};
/**
 * Center 规则 DSL 没有转义：`*`/`?` 是通配，`{NAME}`/`$VAR`（Windows 还有 `%VAR%`）会被展开，
 * 非 Windows 上 `\` 被当作分隔符。含这些字符的真实目录无法按字面写进规则，不能获得目录批准。
 */
export declare function isLiteralApprovalDirectory(directory: string, platform: NodeJS.Platform): boolean;
/**
 * 在 buildFileRules 生成的完整有序规则上编译目录批准，不新增 Center 能力或兜底规则。
 *
 * Center 按首条命中裁决。对每条原规则 R，在其正前方插入子规则 R_in：
 * 路径为 R 与批准目录交集的**可精确表达的子集**，动作仅把已批准操作中的
 * ask/未声明改为 allow，deny 与其他操作原样保留。R_in 命中的路径若没有被
 * 更早规则命中，原本必然由 R 命中，因此只有“R 的 ask 被批准”这一处变化，
 * 无法表达交集时不插入（保持询问）。结果只能等于或窄于
 * “基础裁决为 ask 才转 allow”，不会越过 deny。
 *
 * 文件规则变更时须全量重建，重新计算原规则与批准目录的交集和顺序。
 *
 * Center SetFileRules 按 path 原文去重（保留首次位置、取最后一次内容），
 * 输出不能含重复 path，否则后面的规则内容会被搬到前面的位置。
 */
export declare function applyFileDirectoryApprovals(rules: readonly FilePolicyRule[], approvals: readonly FileSessionApproval[], platform: NodeJS.Platform): FilePolicyRule[];
/** 原生回显的是原始规则路径，目录规则尚未追加 /**；非通配规则已由原生确认匹配。 */
export declare function canApplyFileDirectoryApproval(pattern: string, directory: string, platform: NodeJS.Platform): boolean;
