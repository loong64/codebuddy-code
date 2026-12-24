import { type CommitModifyBackupRequest, type CommitModifyBackupResponse, type EnableModifyBackupRequest, type EnableModifyBackupResponse, type GetExclusionRulesResponse, type ModifyBackupRequest, type ModifyBackupResponse, type QueryModifyBackupCommitsResponse, type RestoreModifyBackupRequest, type RestoreModifyBackupResponse, type SetExclusionRulesRequest, type SetExclusionRulesResponse } from '../../common/center-protocol.generated.js';
import { type SandboxCenterClient, type SandboxCenterRequestOptions } from './sandbox-center-client.js';
export type { BackupReason, CommitModifyBackupRequest, CommitModifyBackupResponse, EnableModifyBackupRequest, EnableModifyBackupResponse, ExclusionRuleItem, GetExclusionRulesRequest, GetExclusionRulesResponse, ModifyBackupRequest, ModifyBackupResponse, ModifyBackupCommitEntry, ModifyBackupFileEntry, QueryModifyBackupCommitsResponse, RestoreModifyBackupRequest, RestoreModifyBackupResponse, SetExclusionRulesRequest, SetExclusionRulesResponse, } from '../../common/center-protocol.generated.js';
export { ExclusionScope } from '../../common/center-protocol.generated.js';
export declare const SANDBOX_BACKUP_EXCLUDED_ROOTS_FEATURE = "sandbox.backup.excluded-roots";
export declare const SANDBOX_BACKUP_CREATED_FILE_CHECK_FEATURE = "sandbox.backup.created-file-check";
/** 全量替换指定会话的排除规则；空数组清空规则。 */
export declare function setBackupExclusionRules(client: SandboxCenterClient, sessionId: string, request: SetExclusionRulesRequest): Promise<SetExclusionRulesResponse>;
/** 查询指定会话当前生效的排除规则。 */
export declare function getBackupExclusionRules(client: SandboxCenterClient, sessionId: string): Promise<GetExclusionRulesResponse>;
/**
 * 判断当前 Center 是否接管了 ModifyBackup 的排除名单裁决。
 * 能力查询失败时返回 false，让旧 Center 继续走本地兼容兜底。
 */
export declare function supportsModifyBackupExcludedRoots(client: SandboxCenterClient | undefined): Promise<boolean>;
/**
 * 判断当前 Center 是否接管创建文件登记的常规文件校验。
 * 没有连接代号的旧适配器不做探测，保留宿主侧兼容校验。
 */
export declare function supportsModifyBackupCreatedFileCheck(client: SandboxCenterClient | undefined): Promise<boolean>;
export declare function enableModifyBackup(client: SandboxCenterClient, sessionId: string, request: EnableModifyBackupRequest): Promise<EnableModifyBackupResponse>;
export declare function modifyBackup(client: SandboxCenterClient, sessionId: string, request: ModifyBackupRequest, requestOptions?: SandboxCenterRequestOptions): Promise<ModifyBackupResponse>;
export declare function commitModifyBackup(client: SandboxCenterClient, sessionId: string, request: CommitModifyBackupRequest): Promise<CommitModifyBackupResponse>;
export declare function queryModifyBackupCommits(client: SandboxCenterClient, sessionId: string): Promise<QueryModifyBackupCommitsResponse>;
export declare function restoreModifyBackup(client: SandboxCenterClient, sessionId: string, request: RestoreModifyBackupRequest, requestOptions?: SandboxCenterRequestOptions): Promise<RestoreModifyBackupResponse>;
