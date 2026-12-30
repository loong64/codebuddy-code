/** JSON 值类型，对应 Rust 侧的 `serde_json::Value`。 */
export type JsonValue = string | number | boolean | null | JsonValue[] | {
    [key: string]: JsonValue;
};
export declare const SANDBOX_SESSION_COMMANDS: {
    readonly START_SESSION: 'sandbox.session.start';
    readonly CLOSE_SESSION: 'sandbox.session.close';
    readonly SET_BOX: 'sandbox.session.set_box';
    readonly UNSET_BOX: 'sandbox.session.unset_box';
    readonly GET_BOX: 'sandbox.session.get_box';
};
export type SandboxSessionIpcCommandNameValue = (typeof SANDBOX_SESSION_COMMANDS)[keyof typeof SANDBOX_SESSION_COMMANDS];
export declare const SANDBOX_CENTER_LIFECYCLE_COMMANDS: {
    readonly GET_CAPABILITIES: 'sandbox.center.get_capabilities';
    readonly SHUTDOWN: 'sandbox.center.shutdown';
    readonly RECORD_TRACE: 'sandbox.center.record_trace';
    readonly FLUSH_TRACE: 'sandbox.center.flush_trace';
    readonly ENABLE_TRACE: 'sandbox.center.enable_trace';
};
export type SandboxCenterIpcCommandNameValue = (typeof SANDBOX_CENTER_LIFECYCLE_COMMANDS)[keyof typeof SANDBOX_CENTER_LIFECYCLE_COMMANDS];
export declare const SANDBOX_CIPHER_COMMANDS: {
    readonly DETECT_SENSITIVE_INFO: 'sandbox.cipher.detect_sensitive_info';
    readonly NOTIFY_ENCRYPTION_CHOICE: 'sandbox.cipher.notify_encryption_choice';
    readonly QUERY_ENTRY: 'sandbox.cipher.query_entry';
    readonly QUERY_ENTRY_LIST: 'sandbox.cipher.query_entry_list';
    readonly ADD_ENTRY: 'sandbox.cipher.add_entry';
    readonly DELETE_ENTRY: 'sandbox.cipher.delete_entry';
    readonly UPDATE_ENTRY: 'sandbox.cipher.update_entry';
    readonly ADD_RULE: 'sandbox.cipher.add_rule';
    readonly UPDATE_RULE: 'sandbox.cipher.update_rule';
    readonly DELETE_RULE: 'sandbox.cipher.delete_rule';
    readonly QUERY_RULE_LIST: 'sandbox.cipher.query_rule_list';
    readonly SET_RULES: 'sandbox.cipher.set_rules';
    readonly SET_CONFIG: 'sandbox.cipher.set_config';
    readonly REQUEST_SENSITIVE_APPROVAL: 'sandbox.cipher.approval.request_sensitive_approval';
    readonly QUERY_SESSION_ENTRY_LIST: 'sandbox.cipher.query_session_entry_list';
    readonly CLEAR_SESSION_ENTRIES: 'sandbox.cipher.clear_session_entries';
};
export type SandboxCipherIpcCommandNameValue = (typeof SANDBOX_CIPHER_COMMANDS)[keyof typeof SANDBOX_CIPHER_COMMANDS];
export declare const SANDBOX_RULES_COMMANDS: {
    readonly ADD_FILE_RULE: 'sandbox.rules.add_file_rule';
    readonly REMOVE_FILE_RULE: 'sandbox.rules.remove_file_rule';
    readonly SET_FILE_RULES: 'sandbox.rules.set_file_rules';
    readonly ADD_NETWORK_RULE: 'sandbox.rules.add_network_rule';
    readonly REMOVE_NETWORK_RULE: 'sandbox.rules.remove_network_rule';
    readonly SET_NETWORK_RULES: 'sandbox.rules.set_network_rules';
    readonly ADD_MACH_RULE: 'sandbox.rules.add_mach_rule';
    readonly REMOVE_MACH_RULE: 'sandbox.rules.remove_mach_rule';
    readonly SET_MACH_RULES: 'sandbox.rules.set_mach_rules';
    readonly ADD_CMD_RULE: 'sandbox.rules.add_cmd_rule';
    readonly REMOVE_CMD_RULE: 'sandbox.rules.remove_cmd_rule';
    readonly SET_CMD_RULES: 'sandbox.rules.set_cmd_rules';
    readonly ADD_FORBIDDEN_PROGRAM: 'sandbox.rules.add_forbidden_program';
    readonly REMOVE_FORBIDDEN_PROGRAM: 'sandbox.rules.remove_forbidden_program';
    readonly SET_HTTP_INTERCEPT: 'sandbox.rules.set_http_intercept';
    readonly GET_RULES: 'sandbox.rules.get_rules';
    readonly DECIDE_FILE: 'sandbox.rules.decide_file';
    readonly DECIDE_NETWORK: 'sandbox.rules.decide_network';
    readonly DECIDE_COMMAND: 'sandbox.rules.decide_command';
    readonly FETCH_PROFILE: 'sandbox.rules.fetch_profile';
    readonly SET_CONFIG: 'sandbox.rules.set_config';
    readonly SET_SESSION_WORKSPACE: 'sandbox.rules.set_session_workspace';
    readonly SET_THREAT_DATABASE: 'sandbox.rules.set_threat_database';
    readonly CHECK_MALICIOUS_DOMAIN: 'sandbox.rules.check_malicious_domain';
    readonly GET_REVISION: 'sandbox.rules.get_revision';
    readonly ISSUE_FILE_TOKEN: 'sandbox.rules.issue_file_token';
    readonly DELEGATE_FILE_OPERATION: 'sandbox.rules.delegate_file_operation';
    readonly DECIDE_FILE_BATCH: 'sandbox.rules.decide_file_batch';
    readonly RELEASE_TOKEN: 'sandbox.rules.release_token';
    readonly SET_FORBIDDEN_PROGRAMS: 'sandbox.rules.set_forbidden_programs';
    readonly RECORD_CREATED_FILE: 'sandbox.rules.record_created_file';
    readonly COUNT_CREATED_DELETE: 'sandbox.rules.count_created_delete';
};
export type SandboxRulesIpcCommandNameValue = (typeof SANDBOX_RULES_COMMANDS)[keyof typeof SANDBOX_RULES_COMMANDS];
export declare const SANDBOX_BACKUP_COMMANDS: {
    readonly ENABLE_MODIFY_BACKUP: 'sandbox.backup.enable_modify_backup';
    readonly MODIFY_BACKUP: 'sandbox.backup.modify_backup';
    readonly COMMIT_MODIFY_BACKUP: 'sandbox.backup.commit_modify_backup';
    readonly QUERY_MODIFY_BACKUP_COMMITS: 'sandbox.backup.query_modify_backup_commits';
    readonly RESTORE_MODIFY_BACKUP: 'sandbox.backup.restore_modify_backup';
    readonly QUERY_MODIFY_BACKUP_COMMIT_FILES: 'sandbox.backup.query_modify_backup_commit_files';
    readonly MODIFY_BACKUP_BATCH: 'sandbox.backup.modify_backup_batch';
    readonly SET_EXCLUSION_RULES: 'sandbox.backup.set_exclusion_rules';
    readonly GET_EXCLUSION_RULES: 'sandbox.backup.get_exclusion_rules';
    readonly DISCARD_MODIFY_BACKUP: 'sandbox.backup.discard_modify_backup';
};
export type SandboxBackupIpcCommandNameValue = (typeof SANDBOX_BACKUP_COMMANDS)[keyof typeof SANDBOX_BACKUP_COMMANDS];
export declare const SANDBOX_DATA_COMMANDS: {
    readonly PUT_DATA: 'sandbox.data.put_data';
    readonly GET_DATA: 'sandbox.data.get_data';
    readonly REMOVE_DATA: 'sandbox.data.remove_data';
    readonly CLEAR_BUSINESS: 'sandbox.data.clear_business';
};
export type SandboxDataIpcCommandNameValue = (typeof SANDBOX_DATA_COMMANDS)[keyof typeof SANDBOX_DATA_COMMANDS];
export declare const SANDBOX_SYNC_COMMANDS: {
    readonly GET_SNAPSHOT: 'sandbox.sync.get_snapshot';
    readonly APPLY_SNAPSHOT: 'sandbox.sync.apply_snapshot';
    readonly DATA_CHANGED: 'sandbox.sync.data_changed';
};
export type SandboxSyncIpcCommandNameValue = (typeof SANDBOX_SYNC_COMMANDS)[keyof typeof SANDBOX_SYNC_COMMANDS];
export declare const SANDBOX_DLP_COMMANDS: {
    readonly PUSH_POLICY: 'sandbox.dlp.push_policy';
    readonly PUSH_DATMON: 'sandbox.dlp.push_datmon';
    readonly PUSH_ENABLE_STATE: 'sandbox.dlp.enable_state';
    readonly PUSH_CLIENT_CONFIG: 'sandbox.dlp.client_config';
    readonly GET_SWITCH_STATE: 'sandbox.dlp.get_switch_state';
    readonly DRAIN_GATEWAY_BLOCKED: 'sandbox.dlp.drain_gateway_blocked';
    readonly PACKAGE_READY: 'sandbox.dlp.package_ready';
};
export type SandboxDlpIpcCommandNameValue = (typeof SANDBOX_DLP_COMMANDS)[keyof typeof SANDBOX_DLP_COMMANDS];
export declare const SANDBOX_RTP_COMMANDS: {
    readonly REPORT_PROXY_METRIC: 'sandbox.rtp.reportProxyMetric';
};
export type SandboxRtpIpcCommandNameValue = (typeof SANDBOX_RTP_COMMANDS)[keyof typeof SANDBOX_RTP_COMMANDS];
export declare const SANDBOX_VFS_COMMANDS: {
    readonly DIFF: 'sandbox.vfs.diff';
    readonly APPLY: 'sandbox.vfs.apply';
    readonly APPLY_STATUS: 'sandbox.vfs.apply_status';
    readonly DISCARD: 'sandbox.vfs.discard';
    readonly LIST_PENDING: 'sandbox.vfs.list_pending';
    readonly STAT: 'sandbox.vfs.stat';
    readonly EXPORT: 'sandbox.vfs.export';
    readonly IMPORT: 'sandbox.vfs.import';
    readonly LIST: 'sandbox.vfs.list';
};
export type SandboxVfsIpcCommandNameValue = (typeof SANDBOX_VFS_COMMANDS)[keyof typeof SANDBOX_VFS_COMMANDS];
export declare const SANDBOX_BOX_COMMANDS: {
    readonly CREATE: 'sandbox.box.create';
    readonly LIST: 'sandbox.box.list';
    readonly GET: 'sandbox.box.get';
    readonly UPDATE: 'sandbox.box.update';
    readonly DESTROY: 'sandbox.box.destroy';
    readonly SET_DEFAULT: 'sandbox.box.set_default';
    readonly UNSET_DEFAULT: 'sandbox.box.unset_default';
    readonly GET_DEFAULT: 'sandbox.box.get_default';
    readonly VFS_DIFF: 'sandbox.box.vfs.diff';
    readonly VFS_APPLY: 'sandbox.box.vfs.apply';
    readonly VFS_APPLY_STATUS: 'sandbox.box.vfs.apply_status';
    readonly VFS_DISCARD: 'sandbox.box.vfs.discard';
    readonly VFS_STAT: 'sandbox.box.vfs.stat';
    readonly VFS_LIST: 'sandbox.box.vfs.list';
    readonly VFS_EXPORT: 'sandbox.box.vfs.export';
    readonly VFS_IMPORT: 'sandbox.box.vfs.import';
    readonly VFS_LIST_PENDING: 'sandbox.box.vfs.list_pending';
    readonly VFS_DIFF_SUMMARY: 'sandbox.box.vfs.diff_summary';
};
export type SandboxBoxIpcCommandNameValue = (typeof SANDBOX_BOX_COMMANDS)[keyof typeof SANDBOX_BOX_COMMANDS];
export declare const SANDBOX_BOX_FS_COMMANDS: {
    readonly STAT: 'sandbox.box.fs.stat';
    readonly READ: 'sandbox.box.fs.read';
    readonly READDIR: 'sandbox.box.fs.readdir';
    readonly WRITE: 'sandbox.box.fs.write';
    readonly MKDIR: 'sandbox.box.fs.mkdir';
    readonly REALPATH: 'sandbox.box.fs.realpath';
};
export type SandboxBoxFsIpcCommandNameValue = (typeof SANDBOX_BOX_FS_COMMANDS)[keyof typeof SANDBOX_BOX_FS_COMMANDS];
export declare const SANDBOX_MONITOR_COMMANDS: {
    readonly QUERY_METRICS: 'sandbox.monitor.query';
    readonly QUERY_SESSION_METRICS: 'sandbox.monitor.query_session';
};
export type SandboxMonitorIpcCommandNameValue = (typeof SANDBOX_MONITOR_COMMANDS)[keyof typeof SANDBOX_MONITOR_COMMANDS];
export declare const SANDBOX_BROKER_CONTROL_COMMANDS: {
    readonly OPEN_EXECUTION: 'sandbox.broker.open_execution';
    readonly RENEW_EXECUTION: 'sandbox.broker.renew_execution';
    readonly CLOSE_EXECUTION: 'sandbox.broker.close_execution';
    readonly QUERY_RECORDS: 'sandbox.broker.query_execution_records';
    readonly SET_FORBIDDEN_EXEC_PATHS: 'sandbox.broker.set_forbidden_exec_paths';
    readonly SEAL_QUIET_EXECUTION: 'sandbox.broker.seal_quiet_execution';
    readonly ACK_RECORDS: 'sandbox.broker.ack_execution_records';
    readonly BIND_NATIVE_EXECUTION: 'sandbox.broker.bind_native_execution';
};
export type SandboxBrokerControlIpcCommandNameValue = (typeof SANDBOX_BROKER_CONTROL_COMMANDS)[keyof typeof SANDBOX_BROKER_CONTROL_COMMANDS];
export declare const SANDBOX_BROKER_DATA_COMMANDS: {
    readonly HANDSHAKE: 'sandbox.broker.handshake';
    readonly FILE_TOKEN: 'sandbox.broker.file_token';
    readonly FILE_OPERATION: 'sandbox.broker.file_operation';
    readonly FILE_WRITE_COMPLETED: 'sandbox.broker.file_write_completed';
    readonly PROGRAM_CHECK: 'sandbox.broker.program_check';
    readonly EXEC_POLICY: 'sandbox.broker.exec_policy';
    readonly OBSERVE_FILE: 'sandbox.rules.decide_file';
    readonly NATIVE_DELETE: 'sandbox.broker.native_delete';
};
export type SandboxBrokerDataIpcCommandNameValue = (typeof SANDBOX_BROKER_DATA_COMMANDS)[keyof typeof SANDBOX_BROKER_DATA_COMMANDS];
/** 所有合法的 center IPC 命令名(cipher/rules/backup/data 四域全集)。 */
export type SandboxCommandName = 'sandbox.session.start' | 'sandbox.session.close' | 'sandbox.session.set_box' | 'sandbox.session.unset_box' | 'sandbox.session.get_box' | 'sandbox.center.get_capabilities' | 'sandbox.center.shutdown' | 'sandbox.center.record_trace' | 'sandbox.center.flush_trace' | 'sandbox.center.enable_trace' | 'sandbox.cipher.detect_sensitive_info' | 'sandbox.cipher.notify_encryption_choice' | 'sandbox.cipher.query_entry' | 'sandbox.cipher.query_entry_list' | 'sandbox.cipher.add_entry' | 'sandbox.cipher.delete_entry' | 'sandbox.cipher.update_entry' | 'sandbox.cipher.add_rule' | 'sandbox.cipher.update_rule' | 'sandbox.cipher.delete_rule' | 'sandbox.cipher.query_rule_list' | 'sandbox.cipher.set_rules' | 'sandbox.cipher.set_config' | 'sandbox.cipher.approval.request_sensitive_approval' | 'sandbox.cipher.query_session_entry_list' | 'sandbox.cipher.clear_session_entries' | 'sandbox.rules.add_file_rule' | 'sandbox.rules.remove_file_rule' | 'sandbox.rules.set_file_rules' | 'sandbox.rules.add_network_rule' | 'sandbox.rules.remove_network_rule' | 'sandbox.rules.set_network_rules' | 'sandbox.rules.add_mach_rule' | 'sandbox.rules.remove_mach_rule' | 'sandbox.rules.set_mach_rules' | 'sandbox.rules.add_cmd_rule' | 'sandbox.rules.remove_cmd_rule' | 'sandbox.rules.set_cmd_rules' | 'sandbox.rules.add_forbidden_program' | 'sandbox.rules.remove_forbidden_program' | 'sandbox.rules.set_http_intercept' | 'sandbox.rules.get_rules' | 'sandbox.rules.decide_file' | 'sandbox.rules.decide_network' | 'sandbox.rules.decide_command' | 'sandbox.rules.fetch_profile' | 'sandbox.rules.set_config' | 'sandbox.rules.set_session_workspace' | 'sandbox.rules.set_threat_database' | 'sandbox.rules.check_malicious_domain' | 'sandbox.rules.get_revision' | 'sandbox.rules.issue_file_token' | 'sandbox.rules.delegate_file_operation' | 'sandbox.rules.decide_file_batch' | 'sandbox.rules.release_token' | 'sandbox.rules.set_forbidden_programs' | 'sandbox.rules.record_created_file' | 'sandbox.rules.count_created_delete' | 'sandbox.backup.enable_modify_backup' | 'sandbox.backup.modify_backup' | 'sandbox.backup.commit_modify_backup' | 'sandbox.backup.query_modify_backup_commits' | 'sandbox.backup.restore_modify_backup' | 'sandbox.backup.query_modify_backup_commit_files' | 'sandbox.backup.modify_backup_batch' | 'sandbox.backup.set_exclusion_rules' | 'sandbox.backup.get_exclusion_rules' | 'sandbox.backup.discard_modify_backup' | 'sandbox.data.put_data' | 'sandbox.data.get_data' | 'sandbox.data.remove_data' | 'sandbox.data.clear_business' | 'sandbox.sync.get_snapshot' | 'sandbox.sync.apply_snapshot' | 'sandbox.sync.data_changed' | 'sandbox.dlp.push_policy' | 'sandbox.dlp.push_datmon' | 'sandbox.dlp.enable_state' | 'sandbox.dlp.client_config' | 'sandbox.dlp.get_switch_state' | 'sandbox.dlp.drain_gateway_blocked' | 'sandbox.dlp.package_ready' | 'sandbox.rtp.reportProxyMetric' | 'sandbox.vfs.diff' | 'sandbox.vfs.apply' | 'sandbox.vfs.apply_status' | 'sandbox.vfs.discard' | 'sandbox.vfs.list_pending' | 'sandbox.vfs.stat' | 'sandbox.vfs.export' | 'sandbox.vfs.import' | 'sandbox.vfs.list' | 'sandbox.box.create' | 'sandbox.box.list' | 'sandbox.box.get' | 'sandbox.box.update' | 'sandbox.box.destroy' | 'sandbox.box.set_default' | 'sandbox.box.unset_default' | 'sandbox.box.get_default' | 'sandbox.box.vfs.diff' | 'sandbox.box.vfs.apply' | 'sandbox.box.vfs.apply_status' | 'sandbox.box.vfs.discard' | 'sandbox.box.vfs.stat' | 'sandbox.box.vfs.list' | 'sandbox.box.vfs.export' | 'sandbox.box.vfs.import' | 'sandbox.box.vfs.list_pending' | 'sandbox.box.vfs.diff_summary' | 'sandbox.box.fs.stat' | 'sandbox.box.fs.read' | 'sandbox.box.fs.readdir' | 'sandbox.box.fs.write' | 'sandbox.box.fs.mkdir' | 'sandbox.box.fs.realpath' | 'sandbox.monitor.query' | 'sandbox.monitor.query_session' | 'sandbox.broker.open_execution' | 'sandbox.broker.renew_execution' | 'sandbox.broker.close_execution' | 'sandbox.broker.query_execution_records' | 'sandbox.broker.set_forbidden_exec_paths' | 'sandbox.broker.seal_quiet_execution' | 'sandbox.broker.ack_execution_records' | 'sandbox.broker.bind_native_execution' | 'sandbox.broker.handshake' | 'sandbox.broker.file_token' | 'sandbox.broker.file_operation' | 'sandbox.broker.file_write_completed' | 'sandbox.broker.program_check' | 'sandbox.broker.exec_policy' | 'sandbox.rules.decide_file' | 'sandbox.broker.native_delete';
/** 所有合法的 center IPC 命令名(cipher/rules/backup/data 四域全集)。 */
export type SandboxCommand = SandboxCommandName;
export declare const FileModifier: {
    readonly Backup: 1;
    readonly Recyclebin: 2;
    readonly CreateOnly: 4;
    readonly AutoGrant: 8;
};
export declare const ExclusionScope: {
    readonly Backup: 1;
    readonly Recyclebin: 2;
};
export type CipherRuleSource = 'user' | 'preset' | 'enterprise';
export type DetectMode = 'forward' | 'reverse';
export type ApprovalDecision = 'deny' | 'allow_plaintext' | 'allow_cipher';
export type RuleCategory = 'temp' | 'global' | 'session' | 'auto_grant' | 'enterprise' | 'token';
export type RuleAction = 'allow' | 'deny' | 'ask';
export type RuleInsertPosition = 'head' | 'tail';
export type WindowsIsolationBackend = 'standard' | 'restricted_token' | 'psec';
export type DecisionReason = 'rule_missing' | 'rule' | 'http_intercept' | 'forbidden_program' | 'dangerous_url' | 'sensitive_info' | 'ipc_fail' | 'network_strict';
export type DecisionDomain = 'file' | 'network' | 'cmd';
export type DecisionRecordSource = 'center_rule' | 'syslog_deny' | 'cli_synthesized';
export type DecisionOperation = 'read' | 'write' | 'delete' | 'rename' | 'execute' | 'connect' | 'dns_resolve' | 'sendto';
export type FileOp = 'read' | 'write' | 'delete' | 'rename';
export type FileOpenOutcome = 'openedExisting' | 'created' | 'overwritten' | 'superseded';
export type FileTokenError = 'alreadyExists' | 'notFound' | 'accessDenied' | 'deliveryFailed' | 'unsupported' | 'openFailed' | 'notGranted';
export type FileOpOutcome = 'recycled' | 'deleted' | 'renamed' | 'targetAbsent';
export type BackupReason = 'a' | 'm' | 'd';
export type RestoreFileStatus = 'staging' | 'staging-failed' | 'applied' | 'apply-failed';
export type VfsChangeKind = 'added' | 'modified' | 'deleted';
export type VfsConflict = 'none' | 'changed' | 'unknown';
export type VfsJobState = 'running' | 'done' | 'failed';
export type FsErrorKind = 'not_found' | 'permission_denied' | 'is_directory' | 'not_directory' | 'already_exists' | 'directory_not_empty' | 'busy' | 'symlink_loop' | 'no_space' | 'read_only_fs' | 'name_too_long' | 'invalid_input' | 'timed_out' | 'io';
export type FsNodeKind = 'file' | 'directory' | 'symlink' | 'other';
export type BrokerErrorCode = 'RECORD_CAPACITY_EXHAUSTED' | 'BROKER_REQUEST_FAILED';
/**
 * StartSession 请求 data — 通知 center 初始化某会话（与 CloseSessionRequest 对称）。
 *        sessionId 为**目标会话**（要启动/初始化哪个），与信封 session_id 语义解耦——
 *        宿主在会话管理流程触发时信封可无 session_id（若信封同时携带且非空，须与本字段一致）；
 *        sessionId 入口强校验：trim 后非空、长度 ≤128 字节、仅允许 `[A-Za-z0-9._:-]`
 *        且不得含 `..` 或单独 `.`（防止用于 `sessions/<sid>` 目录拼接时路径穿越或超长
 *        路径；长度上限与 genie wb-env `--session-key` 的 SESSION_KEY_MAX_LEN 同口径）。
 *        workspace 入口强校验与规范化：trim 后非空、须为本平台绝对路径（POSIX 仅认 `/` 开头，
 *        Windows 仅认盘符 `X:\`/`X:/` 或 UNC）、不含 `..` 路径分量、不含 `{`/`}` 或控制字符；
 *        自动折叠重复分隔符并剥离非根尾分隔符（POSIX 根保留 `/`，Windows 盘符根保留 `X:\`），
 *        规范化结果落库并回显，`/wsp/` 与 `/wsp` 视为同值幂等（不推进 session_revision）。
 *        语义：写入 rules 域 placeholder_ctx.session_workspaces[sid] + 立即预构建无 token 的
 *        RulesView 快照。仅支持带信封路由入口；走 worker 池。
 */
export interface StartSessionRequest {
    sessionId: string;
    workspace: string;
}
/**
 * StartSession 响应 data — 会话初始化回执（与 CloseSessionResponse 对称）。
 *        ok 恒 true，回显已初始化的 sessionId 与规范化后实际生效的 workspace。
 */
export interface StartSessionResponse {
    ok: boolean;
    sessionId: string;
    workspace: string;
}
/**
 * CloseSession 请求 data — 通知 center 清理某会话在全部业务域的状态。
 *        sessionId 为**目标会话**（要关闭哪个），与信封 session_id（请求所属
 *        会话）语义不同——宿主在会话管理流程触发清理时，信封可无 session_id。
 */
export interface CloseSessionRequest {
    sessionId: string;
}
/**
 * CloseSession 响应 data — 清理结果（各域是否确有清理动作）。
 *        ok 恒 true（幂等语义：session 不存在也算成功）；cleanedDomains 列出
 *        实际执行了清理的业务域（"rules"/"backup"/"cipher" 的子集，可能为空）。
 */
export interface CloseSessionResponse {
    ok: boolean;
    cleanedDomains?: string[];
}
/** GetCenterCapabilities 请求 data — 只读能力查询。同步连接提供当前身份，其他调用方省略。 */
export interface GetCenterCapabilitiesRequest {
    enterpriseId?: string;
}
/**
 * GetCenterCapabilities 响应 data — Center 协议和 Broker 能力版本。
 *        features 使用稳定的逻辑能力名；当前 Broker 能力仅在 macOS 开启。
 */
export interface GetCenterCapabilitiesResponse {
    centerProtocolVersion: number;
    brokerProtocolVersion: number;
    brokerEnabled: boolean;
    features: string[];
}
/** ShutdownCenter 请求 data — 主动优雅关停。无字段。 */
export interface ShutdownCenterRequest {
}
/**
 * ShutdownCenter 响应 data — 回执（仅代表命令已接受并置位退出标志；
 *        完整退出在响应发送后异步完成，含 inflight 分段等待与写线程 drain）。
 */
export interface ShutdownCenterResponse {
    accepted: boolean;
}
/** RecordTrace 请求 data — tsbx 将一个完整 Hook 批次交给 center 暂存。 */
export interface RecordTraceRequest {
    records?: JsonValue[];
}
/** EnableTrace 请求 data — 开启时会话与目录必填；关闭时省略会话则关闭全部，环境变量优先。 */
export interface EnableTraceRequest {
    sessionId?: string;
    enabled: boolean;
    outputDir?: string;
}
/** FlushTrace 响应 data — 已同步写盘的字节数与目标文件。 */
export interface TraceFlushResponse {
    bytesWritten: number;
    outputPath: string;
}
/**
 * sandbox-center 独立 IPC 消息信封。与主协议 IpcMessage 解耦(center 无 session,全局单实例)。
 *        message_id 为请求-响应配对键;command 为命令名(三域命令枚举的三段式
 *        字符串:sandbox.cipher/rules/backup.<动作>);
 *        uid 为业务 UID 校验(见 3.0);data 为请求/响应数据(可选);success/error 区分响应成败;
 *        no_reply 标记单向通知(无需响应);session_id 为可选的沙盒会话标识(见下)。
 *
 *        session_id(可选,信封层):标识请求所属的沙盒会话,供按 session 区分/展示。
 *        **部分业务域消费此字段做路由(十五轮 CR 更正)**:backup 域按信封 sid 选
 *        FileManager/判定边界(sessions/ 子树限本 sid),第二步 tsbx 直连 backup 命令
 *        时**必须带**;cipher/rules 域仅透传——open 决策路径 tsbx→cli 信封已带
 *        sessionId(modify_backup_ipc_session_id),cli 经 DETECT_SENSITIVE_INFO 信封
 *        透传给 center,center 再经 AskSensitiveApproval 信封透传给审批方,供审批方
 *        友好展示「哪个 session 的文件触发了敏感审批」。cipher/rules 不传缺省 None。
 *
 *        信封字段组合合法性(三端统一遵循):
 *          - 请求:success/error/no_reply 均缺省(只带 message_id/command/uid/data,可带 session_id);
 *          - 请求-响应:no_reply 缺省,center 必须回响应(success=true 带 data,或 success=false 带 error;
 *            success 与 error 互斥,成功不带 error,失败 data 缺省);
 *          - 单向通知:no_reply=true 时 center 不回响应(success/error 必然不存在);
 *          - 当前全部命令(cipher/rules/backup 三域)均不允许 no_reply=true(请求-响应)。
 */
export interface CenterIpcMessage {
    messageId: string;
    command: string;
    uid: string;
    data?: JsonValue;
    success?: boolean;
    error?: string;
    noReply?: boolean;
    sessionId?: string;
    tokenId?: string;
}
/**
 * 敏感信息条目。敏感信息保护业务的核心数据单元。
 *        id 为不可变主键(center 生成的 UUID,不承载业务语义,永不变更),
 *        plaintext 为明文(被保护的敏感内容,调用方提供,全局唯一),
 *        cipher 为对应密文(center 内部对明文哈希生成的派生数据,调用方不直接设置,全局唯一),
 *        enabled 标记该条目当前是否启用加密保护(新增默认 true),
 *        source 标记下发/产生来源(user 手动添加 / preset 系统自动生成(alias system) / enterprise 企业同步,2026-09-08
 *        取代原 is_by_user 布尔——语义被 source 完全覆盖),供用户筛选、归因展示与同明文合并优先级裁决。
 *        注意:通路 A(明文密钥对精确匹配)只收录 source ∈ {user, enterprise} 的启用条目;source=preset
 *        的审批自动生成条目不进入通路 A(规则命中时的前置上下文已丢失,避免退化为无上下文字面量全局匹配),
 *        仍保留在条目库/会话授权中供逆向还原等链路使用。
 *
 *        密文格式(详见 docs/sandbox-center-cipher-algorithm-design.md):
 *          - 两种格式,由 `extract_prefix` 提取品牌前缀是否成功分流;
 *          - **品牌前缀保留**:提取到品牌前缀(ghp_/AKIA/xoxb- 等)→ `{前缀}` + 20位 Base62 载荷;
 *          - **等长无前缀**:无品牌前缀的明文(纯 hex/纯 alnum 密钥)→ 逐位哈希映射,严格等长
 *            (明文几位密文就几位),严格就地大小写形态(数字产数字/小写产小写/大写产大写);
 *            脱敏失效(明文 <6 位 / 可映射位 <3 含全符号全 CJK / cipher 碰巧等于明文)→ cipher 留空(不加密,A2 档);
 *          - 载荷 = base62_encode( SHA-256(plaintext ‖ salt)[0..16] )[0..20],截取 128bit,不可逆;
 *          - 示例:ghp_3kQ9mZx7vNpLtBwAyTfR、AKIA3kQ9mZx7vNpLtBwA。
 *          - 格式与检测解耦:逆向还原由上层按明文-密文对精确串匹配,cipher 不参与 betterleaks 重扫。
 *
 *        cipher 定位:脱敏展示标识 + 反查标识。
 *          - 脱敏展示:外部默认看 cipher(不暴露明文);
 *          - 反查明文:按 cipher 在 entry 表查找,返回 plaintext(纯表查找,非解密);
 *          - 不参与检测:检测走 betterleaks 引擎(自带库 + 注入 DetectRule),不用 cipher;
 *          - 不参与查重:查重靠 plaintext 全局唯一。
 *
 *        唯一性保证:plaintext 与 cipher 均全局唯一。cipher 唯一由 center 内部全局双盐
 *        (主盐+副盐)+ 拼接兜底 + 生成后查重保证;salt 加密存于 entries.json.enc 元数据行,
 *        不进 entry、不进协议。
 *        id 为不可变主键(center 生成的 UUID),
 *        name 为展示标题(用户手动添加 AddEntry 必填;系统生成 NotifyEncryptionChoice 缺省 ""——
 *        兼容老持久化数据,UI 兜底展示 cipher),
 *        plaintext 为明文(调用方提供,全局唯一),
 */
export interface CipherEntry {
    id: string;
    plaintext: string;
    cipher: string;
    enabled: boolean;
    name?: string;
    /**
     * 【字段退役,2026-09-08 评审定档】原 supports_encryption(字段 7)随破坏性变更退役:它与
     * `cipher != ""` 在全部构造点完全等价(AddEntry 恒加密分支、UpdateEntry 改明文重算
     * `supports_encryption = !cipher.is_empty()`、系统生成 `!empty_cipher`)——是 cipher 空串与否的
     * 冗余副本,无独立消费点(通路 A 匹配器仅转手该标记)。**"是否可加密"由 `cipher` 是否非空表达**:
     * cipher 非空 = 已加密(A1 档);cipher="" = 纯明文存储、不可加密(A2 档:明文过短无可加密载荷 /
     * 载荷可映射位 <3 含全符号全 CJK / 加密决策被拒)。空 cipher 由 enabled_cipher_pairs 过滤,
     * 不进逆向匹配器、不参与还原(aho-corasick 1.x 接受空模式串并在每个位置命中,故不可把空 cipher
     * 作为模式)。旧持久化数据的 supportsEncryption 键由 serde 忽略(单侧私有格式,兼容处理属实现步)。
     * 字段号 7 随本字段退役不复用。
     */
    isTemp?: boolean;
    source?: CipherRuleSource;
    /**
     * entry 级行为三态(2026-09-08 评审定档,承载 AddEntryRequest.action/ask_options——请求字段须有
     * 持久化落点,否则语义在 center 内丢失):适用对象为 source ∈ {user, enterprise} 的条目,语义是
     * 通路 A 命中该明文时的行为。缺省 None=ask(现状行为,存量 entry 零迁移——恒走既有审批/授权链路);
     * deny=命中即拒绝;allow=放行明文不上报。审批 allow_cipher 自动生成的 preset 条目 source=preset,
     * 不进入通路 A,其 action 恒 None(命中只由通路 B 规则裁决,不再被通路 A 兜底拦截)。
     * 通路 B(bl 规则)命中同明文时规则侧权威(内容检测权威通路),本字段只在
     * 通路 A 胜出(无规则命中)时参与裁决;跨通路冲突取最严(deny > ask > allow)。
     */
    action?: RuleAction;
    /**
     * entry 级 ask 态审批选项集(ApprovalDecision 子集):空=缺省全集 {allow_cipher, allow_plaintext, deny}。
     * 通路 A 命中组装 DetectedItem.ask_options 时取本值(∩ 能力归一;仅 source ∈ {user, enterprise} 的条目可被通路 A 命中,preset 自动生成条目不参与);同明文跨通路合并选项集随胜者(Q3 改档)。
     * 仅 action=ask 时有意义。不可加密 entry(cipher="" 的 A2 档)选项集不含 allow_cipher(center 组装时归一)。
     */
    askOptions?: ApprovalDecision[];
    /**
     * 条目内命中片段区间(2026-12-08 新增,同年撤销扩段后恒为空):原用于「数字串扩段」把整段
     * 拆成多个子锁;扩段逻辑已移除(逐段独立替换,每个命中段一条 entry),本字段不再回填。
     * 协议字段保留以兼容前端契约,恒为空数组。
     */
    segments?: CipherEntrySegment[];
    /**
     * 每处密文在 maskedContent 中的左右邻接上下文(2026-12-08 新增):前端按「至少一侧邻接
     * 与任一条上下文一致」区分「模型引用脱敏片段」与「模型自写号码恰好含同密文」——
     * 前者出锁可还原,后者不出锁(防错位还原)。同一密文在 maskedContent 中出现多处时按
     * 出现次序记录多条。老数据无本字段时前端回退旧口径(按密文匹配出锁)。
     */
    occurrences?: CipherEntryOccurrence[];
}
/** 密文在 maskedContent 中一处出现的左右邻接上下文(CipherEntry.occurrences 的元素,2026-12-08 新增)。 */
export interface CipherEntryOccurrence {
    left: string;
    right: string;
}
/** 条目内命中片段的区间与原文(CipherEntry.segments 的元素,2026-12-08 新增)。 */
export interface CipherEntrySegment {
    start: number;
    end: number;
    plaintext: string;
}
/**
 * 检测规则。敏感信息检测的规则数据单元。
 *        id 为不可变主键(center 生成的 UUID),
 *        name 为展示标题(用户规则 AddRule 必填;内置规则从 id 派生 kebab→Title Case,如 github-pat→Github Pat),
 *        rule 为**完整 TOML [[rules]] 块原文**(含 regex/entropy/filter/secretGroup/keywords/description 等
 *        全部字段,一个字符串完整返回,上层原样展示;center 不解释块内容):
 *          内置规则由 build.rs 从 betterleaks.toml/workbuddy-rules.toml 原样切分(规范块,不含 center 附加信息);
 *          用户规则为 AddRule 提交块经 center 规范化(id 覆写为 center UUID、CRLF 归一、单换行结尾);
 *        去重键为块内 regex(全局唯一;格式不同但 regex 相同的规则视为重复),
 *        enabled 标记该规则当前是否启用(新增默认 true)。
 *        【字段退役,2026-09-08 评审定档】原 is_by_user(字段 4)与 supports_encryption(字段 6)随破坏性变更退役:
 *        is_by_user 语义被 source 完全覆盖(system ⟺ 旧 false 系统预置、user/enterprise ⟺ 旧 true);
 *        supports_encryption 是 center 内部派生值(merge_rules 加载时从不读旧值,builtin 分支按
 *        NO_ENCRYPTION_RULE_IDS deny-list/origin 重算、user 分支按 parent_rule_id 重算,磁盘值本就是
 *        冗余副本),能力判定移入 center 内部 RuleMeta 结构,不再上 wire——消费方对"该命中项可否加密"
 *        的感知经 DetectedItem.ask_options(含 allow_cipher ⟺ 可加密)承载。字段号 4/6 不复用。
 *        origin 标记技术来源(betterleaks 内置 / workbuddy 内置 / 用户自定义),诊断/审计区分命中来源用。
 *        【能力口径,2026-09-10 定档】parentRuleId(原字段 10)随「特例化关联」语义退役:启用即加密——
 *        所有 enabled 规则(含 workbuddy 内置与未关联的用户规则)命中项均可加密,能力判定不再依赖派生来源,
 *        仅弱脱敏/判空等算法性判据可再剔除 allow_cipher。字段号 10 不复用。
 *        删除约束:仅 source=user/enterprise 的规则可删除,system 预置规则不可删(只能用 UpdateRule 禁用)。
 */
export interface DetectRule {
    id: string;
    rule: string;
    enabled: boolean;
    name: string;
    category?: string;
    tags?: string[];
    origin?: string;
    action?: RuleAction;
    askOptions?: ApprovalDecision[];
    source?: CipherRuleSource;
}
/**
 * 单条敏感信息命中项,携带来源信息,供审批询问展示与对账。
 *       **全链路唯一结构**:detect 响应 / PendingDetections 登记 / 审批请求 / 审批响应 都用它,
 *       不额外定义 ApprovalItem。rule_name 直接存规则名(非 rule_id):协调器经 DetectView
 *       传入的规则名映射快照在 detect 出口就映射好,下游(pending/审批)不再二次映射。
 *       rule_id 为命中规则的 id(通路 B),仅供 center 内部给自动生成的 CipherEntry 派生展示名
 *       (判 source:自定义规则用 rule.name、系统预置规则用 rule.id),不对外展示;
 *       与 rule_name 不冗余——rule_name 服务审批展示,rule_id 服务内部命名。
 *       - 通路 A(明文密钥对精确匹配)命中:rule_name 为空、rule_id 为空,source="plaintext"(命中已记录明文条目);
 *       - 通路 B(betterleaks 正则规则)命中:rule_name 为命中规则的 name、rule_id 为命中规则的 id,source="regex";
 *         若 rule_id 在映射快照中找不到(规则被删/未加载),rule_name 为空但 source 仍为 "regex"(rule_id 仍带出)。
 *       - 逆向检测(detect_mode=reverse)命中:rule_name/rule_id/category 均空,source="cipher",cipher 字段填命中的
 *         cipher 串(上层替换依据),plaintext 为该 cipher 反查得到的明文。逆向只走 cipher 精确多模式匹配,不走 betterleaks。
 *       bidirectional 因 detect 响应(需 Serialize 发出)、审批请求(center 发,Serialize)、
 *       审批响应(原样带回,center 收,Deserialize)三处都要用。
 */
export interface DetectedItem {
    plaintext: string;
    ruleName?: string;
    source: string;
    /**
     * 命中规则的 id(通路 B,仅 center 内部消费:给 allow_cipher 自动生成的 CipherEntry 派生展示名、
     * extract_prefix 前缀提取反查规则 regex;判 source:自定义/企业规则用 rule.name、system 预置用 rule.id)。
     * 通路 A / betterleaks 空 RuleID / 逆向检测为空。client 回传方向(notify/approval-response 回带)
     * 携带时 center 以命中集为权威、忽略回传值(CR#2 防伪造前缀)。
     */
    ruleId?: string;
    /**
     * 命中数据的来源层级(2026-09-08 评审定档):上层据此前置分流(如 enterprise 命中不可降级、
     * system 条目走默认审批文案)。值 = 胜出数据源的 CipherRuleSource:
     * - 通路 B 命中:胜出规则(同明文多条规则命中按 enterprise > user > system 取胜者)的 source;
     * - 通路 A 命中:胜出条目(仅 source ∈ {user, enterprise} 的启用条目参与通路 A,同明文多 entry 命中按 enterprise > user 取胜者;preset 自动生成条目不参与)的 source;
     * - 逆向检测(source="cipher"):反查到的 entry 的 source。
     * 与 source(检测通路)正交:source 答「哪条通路找到的」,cipherSource 答「胜出数据属于哪一层」。
     * client 回传方向(notify/approval-response 回带)携带时 center 以命中集为权威、忽略回传值。
     */
    cipherSource?: CipherRuleSource;
    category?: string;
    cipher?: string;
    /**
     * 命中项的裁决 action(2026-09-08 评审定档,center 下发前已按多规则合并定档):
     * - allow:命中项放行明文——**center 侧已在检测出口剔除,正常链路不会下发 allow 项**
     *   (防御位:逆向/缓存重放等特殊路径若出现,上层按放行处理);
     * - deny:命中项拒绝访问——decide_file 按需检测路径据此直接合成 deny(异步确认模式);
     *   普通 detect 保留上报(审计可见性),上层据此前置分流;
     * - ask:走既有加密授权链路(现状行为)。
     * 值 = 胜出规则(通路 B)或胜出 entry(通路 A)的 action,缺省 ask;
     * 跨通路冲突取最严(deny > ask > allow)。多规则命中合并见 DetectRule.action @doc。
     * client 回传方向携带时 center 以命中集为权威、忽略回传值。
     */
    action?: RuleAction;
    /**
     * 命中项的审批选项集(Q3 定档 + 能力归一,2026-09-08 评审):
     * - 值 = 胜出规则的 DetectRule.ask_options(空=缺省全集 {allow_cipher, allow_plaintext, deny}),
     *   **再 ∩ 命中项加密能力**——center 下发前已归一,不可加密命中项(高熵宽泛规则/workbuddy 规则/
     *   无合法派生来源,原 supports_encryption=false 语义)的选项集**不含 allow_cipher**(可退化为
     *   [allow_plaintext, deny] 或仅 [deny]);通路 A 命中取 entry 自身 ask_options
     *   (entry 级定制,Q11 追加定档;缺省 None=全集),不再恒缺省全集。
     * - **取代原 supports_encryption 字段 5**(随本变更退役,字段号不复用):"是否可加密"由
     *   ask_options 是否含 allow_cipher 表达,信息无损且上层零二次计算——审批 UI 直接按选项集渲染,
     *   不再存在"规则选项 ∩ 能力"的双读(原 supports_encryption 与 ask_options 两字段交叉判定的合并逻辑
     *   收敛到 center 下发前单点完成);center apply_decision 拦截逻辑同样改读 ask_options。
     * - **随胜者**(Q3 改档,2026-09-08):同明文多规则合并时选项集随胜出规则(与归因同源),
     *   center 单点下发已归一值;原「上层取交集」口径废弃——上层不得再对多命中取交集
     *   (交集可能意外收窄,如 [allow_cipher,deny]∩[allow_plaintext,deny]=[deny],
     *   两个合法定制合并后只剩拒绝)。
     * - **弱脱敏判据**(2026-09-09 中文/混合明文增强,阈值 0.90):center 按 flip 结构
     *   预判翻转后**原样保留**占比(前缀段 + 符号/中文等不可映射位 / 明文总位数,与 flip
     *   输出逐位同构,不真跑哈希);保留 ≥90% → 剔除 allow_cipher(密文 90%+ 与明文相同,
     *   「允许脱敏」选项无意义——如中文规则命中的纯中文/中文主体明文)。归一入口与加密
     *   能力(supports_encryption)同点:normalize_ask_options 的
     *   can_encrypt = supports_encryption && !weak_mask。
     * - client 回传方向(notify/approval-response 回带)携带时 center 以命中集为权威、忽略回传值。
     * - 逆向检测(source="cipher")省略本字段(逆向是还原,不触发审批选项)。
     */
    askOptions?: ApprovalDecision[];
}
/**
 * DetectSensitiveInfo 请求 data — 检测给定内容中是否包含敏感信息。
 *        detect_mode 决定检测方向(见 DetectMode 枚举):
 *          - forward(默认,不传=正向):双通路检测——明文密钥对(CipherEntry.plaintext,仅 source ∈ {user, enterprise}
 *            的启用条目;审批自动生成的 preset 条目不参与通路 A)由 center 内存 aho-corasick
 *            精确匹配,正则规则(内置库 + 用户自定义 DetectRule)走 betterleaks 引擎;两路结果合并去重。
 *          - reverse(逆向):仅对 enabled 条目的 cipher 做精确多模式匹配,命中反查 plaintext 返回。
 *            **不走 betterleaks、不登记 PendingDetections、忽略 for_open_decision**(逆向是还原,不触发加密登记/审批)。
 *            响应 detected_items 每条带 cipher(命中串)+ plaintext(反查明文)+ source="cipher";上层据 cipher 在文本定位替换。
 *        扫描为纯函数(不产持久副作用),但正向检测会(逆向不登记)把 detection_id → 命中集登记进
 *        PendingDetections(容量 5000 FIFO + TTL 5min),供 NotifyEncryptionChoice 校验绑定(CR M3);
 *        用户确认加密后由 NotifyEncryptionChoice 建立密钥对并关联 detection_id。
 *        **整体检测开关 detection_enabled=false 时,正向与逆向检测一致短路返回 skipped
 *        (skipReason="detection_disabled")**(不扫描、不起 betterleaks、不读文件、不登记
 *        pending)——关检测=任何检测都不做,不区分方向。CR5:归位 skipped 三态(此前裸
 *        空列表会被 cli enrich 误判真 clean 清掉已带明细,见响应侧 skip_reason 值域)。
 *        filePath 与 content 二选一:content 非空优先用之;content 空时用 filePath 读文件检测;
 *        两者都空返回错误。content 不设大小上限,全量检测(§3.7)——信任边界=同机已鉴权 client
 *        (信封 uid 校验通过者):content 路径依赖此信任边界,不防恶意/失控 client 的超大 payload
 *        (仅 filePath 路径有 detectMaxFileSizeBytes 跳过);若需放开到更低信任度,须先加 content 软护栏。
 */
export interface DetectSensitiveInfoRequest {
    filePath?: string;
    content?: string;
    /**
     * open 决策路径专用:宿主 cli 的 check_file_open_access 传 true,命中敏感时 center 同步经
     * AskSensitiveApproval 回问业务侧并据 decision 处理(落盘/放行/拒绝)+ 响应带 decision。
     * 普通 detect(renderer 主动检测)不传/false:纯检测返回命中项,不触发 approval/落盘。
     * **逆向检测(detect_mode=reverse)忽略此标记**(逆向不触发 approval/落盘)。
     */
    forOpenDecision?: boolean;
    /** 检测方向:forward(正向,默认,不传=正向)/ reverse(逆向)。详见 DetectMode 枚举。 */
    detectMode?: DetectMode;
}
/**
 * DetectSensitiveInfo 响应 data。
 *        detection_id 为 center 生成的 UUID(全局唯一),标识本次检测;正向检测用于 NotifyEncryptionChoice 关联,
 *        逆向检测仅作日志关联键(逆向不登记 PendingDetections,detection_id 不参与 Notify 绑定)。
 *        detected_items 为检测命中的敏感信息项列表(DetectedItem,含规则名与来源);列表为空表示未检测到,
 *        非空时上层据此向用户展示并让其决策是否加密(正向),或据 cipher 定位替换还原明文(逆向)。
 *        逆向检测(detect_mode=reverse)的 detected_items 每条带 cipher(命中串)+ plaintext(反查明文)+
 *        source="cipher",rule_name/rule_id/category 均省略;逆向不走 betterleaks,故无 scan_failed/partial_regex_failed。
 *        skip_reason 为检测被跳过的原因:file_path 文件超检测上限时为 "file_too_large"
 *        (此时 detected_items 为空,但不是"无敏感信息"而是"未检测"),正常检测时不返回。
 *        三态语义(命中优先):sensitive(detected_items 非空,无论是否带 skip_reason)/
 *        clean(空+无 skip_reason)/ skipped(空+skip_reason)。
 *        skip_reason 取值(完整表,CR5 恢复被挤掉的 scan_failed/partial_regex_failed):
 *          - "detection_disabled":检测开关被 SetConfig 关闭,未检测(CR4:此前裸空
 *            列表会被 cli enrich 误判真 clean 清掉已有明细,现归位 skipped 三态);
 *          - "reverse_no_session":逆向检测无 session_id,无法界定当前会话授权集,
 *            宁可不还原也不越权(同 CR4 口径,防御性归位);
 *          - "file_too_large":文件超 detectMaxFileSizeBytes,未检测;
 *          - "binary_file":文件二进制嗅探命中(前 8KB 含 NUL),文本检测无意义;
 *          - "non_utf8":文件非 UTF-8 文本,无法按文本扫描;
 *          - "file_not_found":filePath 不存在(探测式 open 大量命中,非故障);
 *          - "not_regular_file":filePath 指向目录等非普通文件;
 *          - "scan_failed":通路 B(betterleaks)启动/超时/JSON 解析失败或后端不可用,
 *            且通路 A 也无命中 → 整体未检测(修复前这些失败静默返回空命中,与真
 *            clean 不可区分,假阴性无审计);
 *          - "partial_regex_failed":通路 B 失败但通路 A 有命中 → detected_items 非空,
 *            三态归 sensitive(命中项仍需走审批/授权),skip_reason 仅作审计信息标记
 *            通路 B 假阴性。
 *        调用方收到 skipped 须按"未检测"处理,区分消费场景:
 *          - 普通 detect(如 renderer 主动检测):不得默认放行(安全控制必要条件,skipped ≠ clean);
 *          - open 决策路径(cli check_file_open_access):允许 fail-open 放行(性能取舍,避免超大文件锁死读取),
 *            详见 check_file_open_access.rs(CR2:原"一律不得放行"已按 open 路径放宽);
 *            但 partial_regex_failed 有命中时 cli 继续走 decision 审批,不放行已确认命中。
 */
export interface DetectSensitiveInfoResponse {
    detectionId: string;
    detectedItems?: DetectedItem[];
    skipReason?: string;
    /**
     * open 决策路径:命中敏感非空时,center 同步经 AskSensitiveApproval 回问业务侧,据 decision
     * 处理(allow_cipher 落盘+关联 detectionId / allow_plaintext 放行 / deny restore)并回填此字段供
     * 宿主 cli 据 decision 决定 allow/deny。clean/skipped 路径不填(向后兼容,老 client 零感知)。
     */
    decision?: ApprovalDecision;
    /**
     * DLP 直连 prompt 敏感检测（企业版 + DLP 生效时改走 wbdlp，263 规则）结果回传：
     * - masked_content：center 用 cipher 可逆加密生成的脱敏后完整 prompt，仅 action=mask 场景返回，
     *   消费方据此直接替换用户输入、不弹审批框（wbdlp 不回脱敏文本，脱敏由 center 执行）。
     * - intercept_message：DLP 直连拦截文案，仅 action=intercept 场景返回，对话流 UI 直接展示。
     */
    maskedContent?: string;
    interceptMessage?: string;
    /**
     * DLP 直连脱敏(mask)时本次实际落库的 cipher 条目(新建 + 重启用 + 复用既有,均含最终密文),
     * 与 masked_content 同返,供前端挂载敏感保护元数据(protectionId/plaintext/cipher)以支持点击还原明文。
     * 仅 action=mask 返回;其余分支缺省 None(序列化省略)。
     */
    maskEntries?: CipherEntry[];
    /**
     * DLP 直连脱敏(mask)条目完整性标记：本次 `maskEntries` 因累计(明文+密文)超过 4 MiB 上限被截断时为 true。
     * 此时 maskedContent 仍是完整脱敏文本，但被截掉的条目无法用于逐字段替换/点击还原；
     * 依赖 entries 做字段级替换的消费方（多 item / 多模态 / tool-result）可用 truncatedEntryIds 经
     * query_entry_list 按 id 补拉完整映射后再替换（不断主流程），仅补拉失败/补不全才兜底拦截。
     * 仅 action=mask 且发生截断时返回；其余分支缺省 undefined（序列化省略，向后兼容）。
     */
    maskEntriesTruncated?: boolean;
    /**
     * DLP 直连脱敏(mask)条目被截断时，被省略条目的 id 列表（按出现次序，只回传 id、体积有界）；
     * 供消费方经 query_entry_list 按 id 补拉完整映射后再做逐字段替换（不断主流程）。
     * 仅 action=mask 且发生截断时返回；其余分支缺省 undefined（序列化省略）。
     */
    truncatedEntryIds?: string[];
}
/**
 * NotifyEncryptionChoice 请求 data — 上报用户对某次检测命中的加密决策(对齐
 *        AskSensitiveApprovalResponse 同构:items + decision + reason)。
 *        client 自带 decision(center 不再反向询问业务侧),center 据 decision 统一处理:
 *        allow_cipher 生成 CipherEntry 并关联 detection_id;allow_plaintext 不加密放行;deny 不落盘可重试。
 *        【绑定约束】detection_id 必须来自一次真实 Detect(PendingDetections 在表且未过期),
 *        且 items 的 plaintext ⊆ 该次命中集(只能确认检测到的,不能凭空加),否则拒绝。
 *        items 不能为空;不允许包含空白明文;已存在的明文被跳过,不重复生成。
 *        【禁用条目语义】同明文条目存在但 enabled=false(已禁用)时,不新建条目,而是复用其
 *        id/cipher/name 重新启用(enabled 置回 true):cipher 由 SHA-256(plaintext‖salt) 确定性派生,
 *        新建也是同一密文;保住明文全局唯一,避免"禁用条目被误当已加密成功"导致明文失去保护。
 *        【原子性口径】allow_cipher 为尽力加密(best-effort):批量中部分明文 cipher 生成失败
 *        (三次盐碰撞,极罕见)时,成功部分照常落盘不回滚;open 决策路径有任一明文未加密则拒绝 open
 *        (fail-close 于放行侧,不回滚已落盘部分);禁用条目重新启用与新建条目同事务(入队/写盘失败
 *        一并回滚:新建删除、重新启用复原为禁用)。
 *        【已知局限】未落盘的明文不进通路 A(通路 A 只匹配已入库且 source ∈ {user, enterprise} 的启用条目);
 *        本命令 allow_cipher 自动生成的条目 source=preset,按设计同样不参与通路 A(规则前置上下文已丢失,
 *        避免退化为无上下文字面量全局匹配),故其后续仅在再次带规则前置上下文被通路 B 命中时才检出,
 *        无通路 A 兜底、无自动重试保证——若后续通路 B 也失败,该明文既无可用通路 A 兜底又检测不到,
 *        可能永久脱管(详见 dispatch.rs apply_decision 注释)。彻底闭环需「未加密明文重试队列」,当前版本不实现。
 */
export interface NotifyEncryptionChoiceRequest {
    detectionId: string;
    items?: DetectedItem[];
    decision: ApprovalDecision;
    reason?: string;
    isTemp?: boolean;
}
/**
 * NotifyEncryptionChoice 响应 data — 回执 detection_id,并返回本次自动生成的条目列表。
 *        entries 为 center 据决策(allow_cipher)自动生成的 CipherEntry(source=preset);
 *        已存在的明文被跳过,不在 entries 中。decision 由 request 自带,response 不再回显。
 */
export interface NotifyEncryptionChoiceResponse {
    detectionId: string;
    entries?: CipherEntry[];
}
/**
 * QueryEntry 请求 data — 查询敏感信息条目,支持按 id / plaintext / cipher 查询:
 *        1. 传 id          → 按主键精确查(主键唯一,命中最多一条);最优先。
 *        2. 仅传 plaintext → 按明文精确查(明文全局唯一,命中最多一条);
 *        3. 仅传 cipher    → 按密文精确查(密文全局唯一,命中最多一条);
 *        4. 传 plaintext + cipher(不传 id) → AND,返回命中列表(最多一条)。
 *        5. 都不传         → 不合法,center 返回错误(列表用 QueryEntryList)。
 *        id 与 plaintext/cipher 同时传时:id 优先定位并做一致性校验,不一致返回空。
 */
export interface QueryEntryRequest {
    id?: string;
    plaintext?: string;
    cipher?: string;
}
/**
 * QueryEntry 响应 data — 返回匹配到的敏感信息条目列表(无匹配时为空数组)。
 *        按 id / plaintext / cipher 查时最多一条(主键/明文/密文均全局唯一);
 *        返回列表是为统一响应结构(空=未命中,单条=命中),实际最多一条。
 */
export interface QueryEntryResponse {
    entries?: CipherEntry[];
}
/**
 * QueryEntryList 请求 data — 批量查询敏感信息条目。
 *        支持按 id 集合 / 明文集合 / 密文集合过滤,多条件同时传取交集;都不传返回全部。
 *        可选 query 模糊搜索(子串忽略大小写,匹配 name/plaintext/cipher)与 source 来源过滤:
 *          二者均为**普通过滤**(参与排序+分页),**不计入集合过滤的全量返回分支**(has_set_filters 只看
 *          ids/plaintexts/ciphers)。详见 docs/sandbox-center-cipher-fuzzy-search-design.md §A.2.0 三段语义契约。
 *        分页(offset/limit 模式):
 *          - page_size 不传或传 0 → 全量返回(向后兼容,老调用方零感知);
 *          - page_size 传正值 → 按 page_size 分页,服务端钳上限 500(超出静默取 500);
 *          - offset 为页内偏移(默认 0),offset >= total 时返回空列表 + has_more=false(不报错);
 *          - 服务端按 id 升序排序后切片,保证翻页间顺序稳定;
 *        集合过滤(ids/plaintexts/ciphers 任一非空)为精确查找语义:忽略分页参数、不排序,
 *        命中全量返回(响应仍带 total = 命中数)。
 */
export interface QueryEntryListRequest {
    ids?: string[];
    plaintexts?: string[];
    ciphers?: string[];
    pageSize?: number;
    offset?: number;
    /** 模糊搜索关键字(子串忽略大小写,匹配 name/plaintext/cipher)。不传/空串=不过滤。 */
    query?: string;
    /**
     * 按来源过滤(2026-09-08 定档,取代原 isByUser 字段 7——is_by_user 语义被 CipherEntry.source
     * 覆盖:true→user、false→system;新增 enterprise 维度)。不传=不限。
     * 模糊搜索与来源过滤均为**普通过滤**(参与排序+分页),不计入集合过滤的全量返回分支
     * (has_set_filters 只看 ids/plaintexts/ciphers,契约 §A.2.0)。字段号 7 随 isByUser 退役不复用。
     */
    source?: CipherRuleSource;
}
/**
 * QueryEntryList 响应 data — 返回匹配的敏感信息条目列表(无匹配时为空数组)。
 *        total 为过滤后总条数(分页前),offset 回显请求偏移(未传则为 0),
 *        has_more = offset + 本次条数 < total(全量模式恒为 false)。
 */
export interface QueryEntryListResponse {
    entries?: CipherEntry[];
    total: number;
    offset: number;
    hasMore: boolean;
}
/**
 * AddEntry 请求 data — 添加一个敏感信息条目。
 *        调用方提供明文 plaintext + name 展示标题(均必填);id 与 cipher 均由 center 内部生成。
 *        新增条目默认 enabled=true、source=user(缺省,手动添加)。center 校验 plaintext 全局唯一(重复则失败)、
 *        name 非空(空白报错,与 AddRule.name 对齐)。name 不 trim 保留原始字节落库(仅判空用 trim)。
 *        【entry 级三态,2026-09-08 评审定档】action/ask_options 随请求下发,对齐 AddRuleRequest 改造:
 *        通路 A 命中该明文时的行为由 entry 自身 action 决定(此前通档恒 ask;仅 source ∈ {user, enterprise}
 *        的条目参与通路 A,审批自动生成的 preset 条目不参与):
 *        - ask(缺省)=现状行为,命中走审批/授权链路;ask_options 定制审批选项集(同明文合并随胜者,Q3 改档)。
 *          entry 级选项集与命中该明文的胜出规则(DetectRule.ask_options)共同参与交集,能力归一规则同
 *          DetectedItem.ask_options(不可加密 entry——cipher="" 的 A2 档——选项集不含 allow_cipher);
 *        - deny=命中即拒绝访问(通路 A 命中该明文的 open 决策直接 deny,异步确认模式同规则 deny);
 *        - allow=放行明文(通路 A 命中不上报、不升 ask,仅审计日志)。
 *        通路 B(bl 正则)命中同明文时仍以规则侧为权威(bl 是内容检测权威通路),entry 级 action
 *        只在通路 A 胜出(无规则命中)时生效;跨通路冲突取最严(deny > ask > allow)。
 *        【恒加密,2026-09-14 定档】AddEntry 无条件尝试生成密文(前缀走**规则字面候选表优先**:
 *        全库 enabled 规则的开头字面前缀并集取最长命中,覆盖 AKIA/ASIA 等无分隔符品牌前缀;
 *        未命中再降级明文启发式——与审批链路同一提取函数),不再需要
 *        调用方声明 encryptable / 预检 matchedRuleId——所有规则、所有 entry 原则上都支持加密。
 *        center 仅保留算法性下限(明文 <6 位 / 载荷可映射位 <3 / 弱脱敏保留率 ≥90%):不满足时
 *        密文留空(cipher="" 的 A2 档,纯明文存储),entry 仍落库看护该明文;ask_options 由检测侧
 *        按能力归一自动剔除 allow_cipher(A2 档命中项选项集不含 allow_cipher,能力恢复后自动还原)。
 */
export interface AddEntryRequest {
    plaintext: string;
    name: string;
    /**
     * 条目下发来源(2026-09-08 定档):缺省 None=user(用户手动添加,现状行为);
     * enterprise=企业同步的明文对清单(合法性由上层业务保证,center 不设守卫);
     * system 一律拒绝(系统自动生成只来自审批链路,不可经 IPC 注入)。
     * user/enterprise 条目参与通路 A 明文匹配与同明文多 entry 命中合并的来源优先级裁决
     * (enterprise > user)及归因展示(preset 自动生成条目不参与通路 A);不改变 entry 既有语义。
     */
    source?: CipherRuleSource;
    /**
     * entry 级行为三态:allow/deny/ask;缺省 None=ask(现状行为)。语义见 message @doc——通路 A 命中
     * 该明文时的行为(entry 原本恒走 ask 链路,现可定制);通路 B 命中时规则侧权威,本字段不参与。
     */
    action?: RuleAction;
    /**
     * entry 级 ask 态审批可选决策集(ApprovalDecision 子集);空=缺省全集 {allow_cipher, allow_plaintext, deny}。
     * 通路 A 命中组装 DetectedItem.ask_options 时取本值(替代此前恒缺省全集;仅 source ∈ {user, enterprise}
     * 条目可被通路 A 命中);同明文跨通路合并选项集随胜者(Q3 改档,上层零归并)。仅 action=ask 时有意义,其余静默忽略。
     */
    askOptions?: ApprovalDecision[];
}
/** AddEntry 响应 data — 返回完整 entry(center 生成 id + cipher 后的完整条目)。 */
export interface AddEntryResponse {
    entry: CipherEntry;
}
/** DeleteEntry 请求 data — 按主键 id 删除敏感信息条目。 */
export interface DeleteEntryRequest {
    id: string;
}
/** DeleteEntry 响应 data — 空响应,成功与否由信封 success 表达。 */
export interface DeleteEntryResponse {
}
/**
 * UpdateEntry 请求 data — 更新指定敏感信息条目的可变字段。
 *        按主键 id 定位(id 必填,不可变);plaintext / enabled / name 为可选更新字段,传哪个改哪个。
 *        改 plaintext 时 center 校验全局唯一并重新生成 cipher;enabled 用 optional 表示"不传=不改"。
 *        name 语义与 UpdateRule 对齐:不传=不改;字面空串 "" 与不传同义(=不改,不触发清空);
 *        不 trim 保留原始字节落库。
 *        【entry 级三态/来源(CR P1-6 补齐,2026-09-08)】action/ask_options/source 不传=不改。
 *        企业同步流程经此原地改三态与选项集(免删建换 id);source 目标值仅 user/enterprise
 *        (置为 preset 拒绝——系统条目只读来源);preset 条目经 UpdateEntry(source=enterprise)
 *        升层后恢复参与通路 A;通路 A 的「明文全局唯一」限制下,
 *        企业明文对策略 = UpdateEntry(source=enterprise) 原地升层。
 */
export interface UpdateEntryRequest {
    id: string;
    plaintext?: string;
    enabled?: boolean;
    name?: string;
    action?: RuleAction;
    askOptions?: ApprovalDecision[];
    source?: CipherRuleSource;
}
/** UpdateEntry 响应 data — 返回更新后的完整 entry(含 center 重新生成的 cipher)。 */
export interface UpdateEntryResponse {
    entry: CipherEntry;
}
/**
 * AddRule 请求 data — 添加一条检测规则。
 *        调用方提供完整 [[rules]] TOML 块 + name 展示标题(均必填);id 由 center 生成。新增默认 enabled=true、source=user(AddRule 缺省)。
 *        rule 块校验(center 严格校验,见下);去重键为块内 regex 全局唯一(重复则失败)、name 非空(空白报错,不再兜底派生)。
 *        块校验清单:恰 1 条 [[rules]];顶层只允许 rules 键(不可带 title/[extend] 等配置级内容);
 *        regex 必填且语法可编译(轻校验,以 betterleaks RE2 为准);keywords 禁非 ASCII
 *        (betterleaks 预过滤对非 ASCII keyword 会重置状态机导致规则永不命中);
 *        块内 id 字段(若有)一律被 center UUID 覆写;secretGroup/entropy/supports_encryption 等字段类型须合法。
 *        name「不 trim」:center 按原始字节落库(前后空格在真实数据中可能有意义)。
 *        【能力口径,2026-09-10 定档】启用即加密:所有 enabled 规则命中项均可加密(能力经内部 RuleMeta 判定,
 *        仅弱脱敏/判空等算法性判据可再剔除 allow_cipher);parentRuleId(原字段 3)随「特例化关联」语义退役,
 *        字段号不复用。betterleaks 扫描到的敏感信息 AddEntry 时同样恒加密(2026-09-14 起无需
 *        带规则 id),统一「所有 entry 原则上都支持加密」语义。
 *        【三态与来源,2026-09-08 评审定档】action/ask_options/source/insert_position 随请求下发:action 缺省
 *        None=ask;source 缺省 None=user,显式 enterprise=企业规则(合法性由上层业务保证,center 不设守卫),
 *        显式 system 一律拒绝(系统预置只来自 build.rs 镜像);insert_position 缺省 head(头插,新规则优先参与
 *        判定,对齐 AddFileRule 体验)。同 regex 冲突时去重(upsert 覆盖,enterprise > user > system)优先于
 *        插入位置,insert_position 只决定同 source 层内的判定序。**同 source 同 regex upsert 保留被覆盖方 id**
 *        (CR P1-6:企业重复下发不换 UUID——命中对账/会话授权按 id 关联,换 id 会断链);
 *        跨 source 覆盖(高胜低)时被覆盖方移除、新条目用新 id(跨 source 是不同规则实体);
 *        三态原地改走 UpdateRule(action/ask_options)。落库成功后输出完整 rule 块原文日志
 *        (不截断,排查企业规则下发问题依赖完整原文;UpdateRule/DeleteRule 同步全量记录变更前后块)。
 */
export interface AddRuleRequest {
    rule: string;
    name: string;
    action?: RuleAction;
    askOptions?: ApprovalDecision[];
    /**
     * 规则下发来源:缺省 None=user;enterprise=企业规则(上层业务注入);
     * system 一律拒绝(系统预置只来自 build.rs 镜像 merge 注入,不可经 IPC 伪造)。
     */
    source?: CipherRuleSource;
    insertPosition?: RuleInsertPosition;
}
/** AddRule 响应 data — 返回完整 rule(center 生成 id 后的完整规则)。 */
export interface AddRuleResponse {
    rule: DetectRule;
}
/**
 * UpdateRule 请求 data — 更新指定检测规则的可变字段。
 *        按主键 id 定位;rule / enabled / name / action / ask_options 为可选更新字段,传哪个改哪个。
 *        id 与 source 均不可改(企业规则生命周期走 AddRule(source=enterprise) upsert +
 *        本命令原地调三态,见 AddRuleRequest @doc)。
 *        rule 为完整 [[rules]] TOML 块(**仅 source=user/enterprise 可改;system 预置改块一律拒绝**,
 *        与改 name 同守卫):与 AddRule 同一校验清单,规范化时 id 保持原值覆写(不换新 UUID);
 *        tags 从块内字段重算。
 *        name 的语义:不传(undefined)=不改;字面空串 "" 与不传同义(=不改,不触发清空),
 *        需改 name 须传非空新值(仅 source=user/enterprise 可改);name「不 trim」按原始字节落库。
 *        【三态原地改(CR P1-6 补齐,2026-09-08)】action/ask_options 不传=不改——企业同步
 *        流程免删建换 id;action 非 ask 时 ask_options 置 None(与 DetectRule 语义一致)。
 */
export interface UpdateRuleRequest {
    id: string;
    rule?: string;
    enabled?: boolean;
    name?: string;
    action?: RuleAction;
    askOptions?: ApprovalDecision[];
}
/** UpdateRule 响应 data — 返回更新后的完整 rule。 */
export interface UpdateRuleResponse {
    rule: DetectRule;
}
/**
 * DeleteRule 请求 data — 按主键 id 删除检测规则。
 *        仅 source=user/enterprise 的规则可删;system 预置规则不可删(只能用 UpdateRule 禁用)。
 */
export interface DeleteRuleRequest {
    id: string;
}
/** DeleteRule 响应 data — 空响应,成功与否由信封 success 表达。 */
export interface DeleteRuleResponse {
}
/**
 * 检测规则下发单元(SetRules 批量入口;字段语义与 AddRuleRequest 逐字段对齐,
 *        校验同清单——含 name 必填非空白;parentRuleId 已随能力口径退役,字段号 3 不复用
 *        (2026-09-10,见 AddRuleRequest @doc)。
 *        source 逐条声明(2026-09-09 定档):企业规则与用户规则**一把**设置进来——
 *        全量同步单请求覆盖两层,无需按层分两次调用。
 */
export interface CipherRuleItem {
    rule: string;
    name: string;
    action?: RuleAction;
    askOptions?: ApprovalDecision[];
    source?: CipherRuleSource;
    enabled?: boolean;
}
/**
 * SetRules 请求 data — 批量全量覆盖检测规则(2026-09-09 新增,企业规则同步主链路)。
 *        语义:对 **user + enterprise 两层**做**全量覆盖**——两层现有规则不在 rules
 *        列表内的一并移除(与 rules 域 SetFileRules「全量替换某层」同构,本命令一次
 *        覆盖两层);preset 内置规则不动。层归属由逐条 CipherRuleItem.source 决定
 *        (缺省 user),企业规则与用户规则一把设置进来。
 *        校验与 AddRule 同清单(逐条):rule 块 prepare+validate、name 必填非空白;任一条失败
 *        **整单拒绝**(全量覆盖语义下无部分成功——落一半的层状态既不是旧态也不是新态,比对无从下手)。
 *        同层同 regex upsert 保留原 id 与原判定序(CR P1-6/P2-5 口径,企业重复同步
 *        不换 UUID、判定序不漂移);层内新增条目按请求序入层(列表序=判定序,不再有
 *        head/tail 位次);user ↔ enterprise 同 regex 换层是两层全量快照的合法变化
 *        (CR 十轮 P2:旧层条目摘除、新层写入,跨 source 不保 id);撞 preset 内置
 *        regex 整单拒绝。enabled 缺省 true;false=禁用占用(占位压内置但不参与检测)。
 *        成功后全量日志:每条规则完整块原文(不截断)+ 分层统计(新增/保留/移除计数),
 *        排查企业规则同步问题依赖完整原文(与 AddRule Q8 同口径)。
 */
export interface SetRulesRequest {
    rules?: CipherRuleItem[];
}
/** SetRules 响应 data — 返回覆盖后该层的落库统计与规则清单。 */
export interface SetRulesResponse {
    total: number;
    added: number;
    updated: number;
    removed: number;
    persistedRules?: DetectRule[];
}
/**
 * QueryRuleList 请求 data — 拉取检测规则列表。
 *        支持按 id 集合 / regex 集合过滤(rules 按规则**正则串**匹配:center 从各规则块解析
 *        regex 比对,非块原文精确匹配),多条件取交集;都不传返回全部。
 *        可选 query 模糊搜索(子串忽略大小写,匹配 name/rule 块原文/id)与 source / enabled 过滤:
 *          均为**普通过滤**(参与排序+分页),**不计入集合过滤的全量返回分支**(has_set_filters 只看
 *          ids/rules)。详见 docs/sandbox-center-cipher-fuzzy-search-design.md §A.2.0 三段语义契约。
 *        source 过滤(2026-09-08 定档)取代原 isByUser 字段 3——is_by_user 语义被 DetectRule.source
 *        覆盖(true→user、false→system),新增 enterprise 维度;字段号 3 随 isByUser 退役不复用。
 *        排序:enterprise > user > system(与判定优先级一致,2026-09-08 定档);同层组内沿用既有序
 *        (用户层 regex 长度降序、系统层 id 升序)。
 *        分页语义与 QueryEntryList 同构(offset/limit,详见该 message 注释):
 *          page_size 不传/0=全量,>500 钳 500;服务端按上述排序切片;
 *          集合过滤(ids/rules 任一非空)同样参与排序与分页(不再全量跳过)。
 */
export interface QueryRuleListRequest {
    ids?: string[];
    rules?: string[];
    enabled?: boolean;
    pageSize?: number;
    offset?: number;
    /**
     * 模糊搜索关键字(子串忽略大小写,匹配 name/rule 块原文/id)。不传/空串=不过滤。
     * 普通过滤:参与排序+分页,不计入 has_set_filters 全量返回分支(契约 §A.2.0)。
     */
    query?: string;
    /** 按来源过滤(user/preset/enterprise)。不传=不限;普通过滤。 */
    source?: CipherRuleSource;
}
/**
 * QueryRuleList 响应 data — 返回匹配的规则列表(无匹配时为空数组)。
 *        total/offset/has_more 分页回执,语义同 QueryEntryListResponse。
 */
export interface QueryRuleListResponse {
    rules?: DetectRule[];
    total: number;
    offset: number;
    hasMore: boolean;
}
/**
 * SetConfig 请求 data — 运行时设置配置(实时生效,不持久化,重启回到启动配置)。
 *        当前支持整体敏感信息检测开关;字段缺省(None)=不改(仅查询当前值)。
 */
export interface SetConfigRequest {
    /**
     * 整体敏感信息检测开关;None=不改(仅查询当前值)。false → DetectSensitiveInfo 短路返回
     * skipped(skipReason="detection_disabled";不扫描、不起 betterleaks、不读文件,CR5 归位)。
     * **正向与逆向检测均受此开关控制**:关检测=任何检测都不做,detect_mode 不区分(正逆向一致短路返回 skipped)。
     */
    detectionEnabled?: boolean;
}
/** SetConfig 响应 data — 回显生效后的当前配置。 */
export interface SetConfigResponse {
    detectionEnabled: boolean;
}
/**
 * QuerySessionEntryList 请求 data — 查询指定会话内授权加密生成的加密条目。
 *        sessionId 为**目标会话**(要查哪个会话的清单)。注意:信封 CenterIpcMessage.session_id
 *        是**请求所属会话**(当前请求从哪个会话发出),二者语义不同——后台审计/跨会话查询/会话删除
 *        流程触发清理时,信封无目标 session_id,故查询目标必须在 data 层。
 *        分页语义同 QueryEntryList:page_size 不传/0=全量,>500 钳 500;offset 默认 0;
 *        服务端按 entry.id 升序切片,保证翻页间顺序稳定。
 */
export interface QuerySessionEntryListRequest {
    sessionId: string;
    pageSize?: number;
    offset?: number;
}
/**
 * QuerySessionEntryList 响应 data — 返回该会话当前仍有效的加密条目。
 *        查询实时反查 EntryStore:条目被删/禁则不在结果中(反映"当前仍有效",非历史授权快照)。
 *        total 为该会话授权的加密条目总数(分页前);offset 回显;has_more=offset+本次条数<total。
 */
export interface QuerySessionEntryListResponse {
    entries?: CipherEntry[];
    total: number;
    offset: number;
    hasMore: boolean;
}
/**
 * ClearSessionEntries 请求 data — 清理指定会话的加密授权记录(会话结束/删除时调用)。
 *        只清 session 与加密条目的**关联记录**,不删除加密条目本身(条目仍可被全库 QueryEntryList 查到)。
 *        sessionId 为目标会话(同 QuerySessionEntryList,信封 session_id 为所属会话,二者不同)。
 */
export interface ClearSessionEntriesRequest {
    sessionId: string;
}
/** ClearSessionEntries 响应 data — 空响应,成功与否由信封 success 表达。 */
export interface ClearSessionEntriesResponse {
}
/**
 * center 在 NotifyEncryptionChoice 落盘前,携带命中的明文+规则名回问业务侧。
 *       items 直接复用 DetectedItem(detect 响应同款),每条含规则名(通路 B)或来源标记(通路 A 已存明文条目),
 *       供业务侧友好展示。整体一个决策(见 Response)。
 *       session_id 在信封层(CenterIpcMessage)透传(open 决策路径所属沙盒会话);file_path 为 open 决策路径
 *       被拦截文件的绝对路径(原样透传不归一化),供审批方展示「哪个文件触发了敏感审批」;普通 detect
 *       (renderer 主动检测)不传 for_open_decision,故无 file_path(缺省 None)。
 *       bidirectional:center 作 client 构造并发送(Serialize)、业务侧接收解析(Deserialize),两端各取所需。
 */
export interface AskSensitiveApprovalRequest {
    detectionId: string;
    items?: DetectedItem[];
    filePath?: string;
}
/**
 * 业务侧返回审批结果。整体一个决策(decision 标量,覆盖全部 items);items 原样带回请求时的命中项供对账。
 *       decision 三态:deny(拒绝,不记录不放行)/ allow_plaintext(允许明文访问,不加密记录仅放行明文使用)/
 *       allow_cipher(允许密文访问,加密记录生成密钥对)。
 *       center 据单一决策统一处理全部命中项:deny 全回滚、allow_cipher 全加密、allow_plaintext 全放行。
 *       bidirectional:业务侧构造并发送(Serialize)、center 作 client 接收解析(Deserialize),两端各取所需。
 */
export interface AskSensitiveApprovalResponse {
    detectionId: string;
    items?: DetectedItem[];
    decision: ApprovalDecision;
    reason?: string;
    isTemp?: boolean;
}
/**
 * 文件规则(三态)。action 为权限=行为 DSL,如 "read=allow|write=deny|delete=deny";
 *        空串=全 deny(fail-safe)。同一权限重复出现时以最后一条为准(设计 v2 §3.2
 *        防御性语义,宿主不应依赖)。path 为 pattern(Windows 目录追加 \**)。
 *        is_directory 标记目录(影响 pattern 生成)。不出现 master 旧 type 字段。
 *        category 为来源层回显(仅 GetRules 响应填充;Add/Set 请求方向忽略
 *        不读——登记层由请求顶层的 category 字段决定,条目内不重复携带)。
 */
export interface FileRuleItem {
    approvedByUser?: boolean;
    path: string;
    action: string;
    comment?: string;
    isDirectory: boolean;
    category?: RuleCategory;
    ruleRef?: string;
}
/**
 * 网络端点规则(三态)。action 为 allow/deny/ask。endpoint 为 host/host:port/ip/CIDR/*。
 *        category 为来源层回显(仅 GetRules 响应填充;请求方向忽略不读)。
 */
export interface NetworkRuleItem {
    endpoint: string;
    action: RuleAction;
    comment?: string;
    category?: RuleCategory;
    ruleRef?: string;
}
/**
 * HTTP 明文拦截规则(三态)。命中 target 的明文 HTTP 请求按 action 处理。
 *        target 为域名(支持 *.example.com 通配)/IP/CIDR;"*" 为兜底通配。
 *        action 为 allow/deny/ask,master 旧 block 等价 deny
 *        (Rust LocalProxy 侧 block/ask 都拦死,区别仅在宿主 post-exec 决策)。
 *        保持 string 不转 RuleAction 枚举:block 是合法入参(入口处归一为
 *        deny 再落库),RuleAction 三值装不下——wire 兼容 block 是历史约定。
 */
export interface HttpInterceptRuleItem {
    target: string;
    action: string;
}
/**
 * HTTP 明文拦截配置(rules 列表 + "*" 兜底,与 NetworkConfig 同构)。
 *        handle_plain_http 在 check_access 放行后,按 rules 顺序找首条 target 命中:
 *        命中(含 "*" 兜底) → 取 action;未命中 → 默认放行(fail-open)。
 */
export interface HttpInterceptConfig {
    rules: HttpInterceptRuleItem[];
}
/**
 * Mach 服务规则(macOS only,三态)。action 为 allow/deny/ask。name 为 Mach 服务名 pattern。
 *        category 为来源层回显(仅 GetRules 响应填充;请求方向忽略不读)。
 */
export interface MachRuleItem {
    name: string;
    action: RuleAction;
    comment?: string;
    category?: RuleCategory;
}
/**
 * 命令规则(三态)。cmd 匹配 argv[0] 的 basename(大小写不敏感);
 *        args 逐位匹配 argv[1..] 前缀(大小写敏感,每 token 支持 "*" 通配单 token);
 *        args 为空 = 不约束参数(拦该命令所有调用); "*" 作为 cmd = 兜底全匹配(此时 args 必须为空)。
 *        action 为 allow/deny/ask。category 为来源层回显(仅 GetRules 响应填充)。
 */
export interface CmdRuleItem {
    cmd: string;
    args?: string[];
    action: RuleAction;
    comment?: string;
    reason?: string;
    category?: RuleCategory;
    ruleRef?: string;
}
/**
 * AddFileRule 请求 data — 追加文件规则(按 category 分层存储)。category 缺省 = session(2026-08-24 R-HST-2 改定,原为 temp)。
 *        insertPosition 缺省 = head（2026-08-28 优化二：新规则最先参与判定，
 *        文件域层内首条命中语义下即置顶；tail = 旧 push 追加行为）。
 */
export interface AddFileRuleRequest {
    rules: FileRuleItem[];
    category?: RuleCategory;
    insertPosition?: RuleInsertPosition;
}
/** RemoveFileRule 请求 data — 按 path 删除文件规则。 */
export interface RemoveFileRuleRequest {
    paths: string[];
    category?: RuleCategory;
}
/** SetFileRules 请求 data — 全量替换某层的文件规则。 */
export interface SetFileRulesRequest {
    rules: FileRuleItem[];
    category?: RuleCategory;
}
/**
 * AddNetworkRule 请求 data — 追加网络规则。insertPosition 缺省 = head
 *        （层内首条具体 endpoint 命中语义下新规则先判；tail = 旧 push 行为）。
 */
export interface AddNetworkRuleRequest {
    rules: NetworkRuleItem[];
    category?: RuleCategory;
    insertPosition?: RuleInsertPosition;
}
export interface RemoveNetworkRuleRequest {
    endpoints: string[];
    category?: RuleCategory;
}
export interface SetNetworkRulesRequest {
    rules: NetworkRuleItem[];
    category?: RuleCategory;
}
/**
 * AddMachRule 请求 data — 追加 Mach 规则。insertPosition 缺省 = head
 *        （产品语义「新规则最先生效」；mach 域 SBPL last-match-wins，center
 *        内部映射为存储尾插——合并集段尾 = 子句尾部 = last-match 胜出，见
 *        RuleInsertPosition 枚举注释）。
 *        **注意（CR 修复，2026-08-30）**：mach 域要复刻旧 push 行为（新条目
 *        存储尾插、SBPL 声明殿后胜出）须传 **head**——tail 在 mach 域映射为
 *        存储头插（既有规则胜），与旧 push 方向相反。勿照搬其它域的
 *        「tail=旧 push」结论。
 */
export interface AddMachRuleRequest {
    rules: MachRuleItem[];
    category?: RuleCategory;
    insertPosition?: RuleInsertPosition;
}
export interface RemoveMachRuleRequest {
    names: string[];
    category?: RuleCategory;
}
export interface SetMachRulesRequest {
    rules: MachRuleItem[];
    category?: RuleCategory;
}
/**
 * AddCmdRule 请求 data — 追加命令规则。insertPosition 缺省 = head
 *        （层内数组序第一条命中 = UI 拖拽序，新规则置顶；tail = 旧 push 行为）。
 */
export interface AddCmdRuleRequest {
    rules: CmdRuleItem[];
    category?: RuleCategory;
    insertPosition?: RuleInsertPosition;
}
export interface RemoveCmdRuleKey {
    cmd: string;
    args?: string[];
}
/** RemoveCmdRule 请求 data — 按 cmd+args 复合键批量删除命令规则。 */
export interface RemoveCmdRuleRequest {
    keys: RemoveCmdRuleKey[];
    category?: RuleCategory;
}
export interface SetCmdRulesRequest {
    rules: CmdRuleItem[];
    category?: RuleCategory;
}
/**
 * 禁运程序规则。program 为可执行文件名/路径（trim 后原样存储，
 *        匹配语义=basename(command) 与 program 整串大小写不敏感比对——
 *        登记什么就比什么，与 cli process_eval::forbidden_program_matches 同源；
 *        不剥 Windows 扩展名，与 cmd_rules 的 normalize_cmd_name 刻意区分）。
 *        category 为来源层回显(仅 GetRules 响应填充;请求方向忽略不读)。
 */
export interface ForbiddenProgramRuleItem {
    program: string;
    comment?: string;
    category?: RuleCategory;
}
/**
 * AddForbiddenProgram 请求 data — 登记禁运程序（命中 decide_command 的
 *        command 维度即短路 Deny，优先于 cmd_rules）。program 为空 fail-closed 拒。
 *        category 缺省落 SESSION（2026-08-24 R-HST-2 改定,原为 TEMP）。
 *        insertPosition 缺省 = head（黑名单存在即拒，位置只影响命中归因，
 *        与其它 Add 命令同构保持接口一致性）。
 */
export interface AddForbiddenProgramRequest {
    program: string;
    category?: RuleCategory;
    insertPosition?: RuleInsertPosition;
}
/** RemoveForbiddenProgram 请求 data — 按 program 精确匹配批量移除禁运程序规则。 */
export interface RemoveForbiddenProgramRequest {
    programs: string[];
    category?: RuleCategory;
}
/**
 * SetForbiddenPrograms 请求 data — 全量替换某层禁运程序。
 *        category 缺省 SESSION（R-HST-2，与 SetCmdRules 一致，禁止缺省落到 Global）。
 *        任一条 program trim 后为空则整批拒绝。category=token 不在命令白名单，IPC 拒绝。
 */
export interface SetForbiddenProgramsRequest {
    rules: ForbiddenProgramRuleItem[];
    category?: RuleCategory;
}
/**
 * SetHttpIntercept 请求 data — 全量设置 HTTP 明文拦截配置。
 *        config 缺省(null) → 清空 httpIntercept（默认空配置）。
 *        入口强校验 action（RuleAction 常量，block→deny），非法值拒绝整份配置(fail-closed)。
 */
export interface SetHttpInterceptRequest {
    config?: HttpInterceptConfig;
}
/**
 * SetThreatDatabase 请求 data — 启用/停用进程级只读恶意域名 SQLite DB。
 *        enabled=true 时原子切换到 path；新 DB 打开或 schema 校验失败时保留当前版本。
 *        enabled=false 时停用内存查询并关闭当前只读连接，不删除 DB 文件。
 *        path 必须是版本化文件名（如 threat-<version>-<sha12>.db），禁止对同一路径
 *        原地覆盖：center 会持有该文件的只读句柄，Unix 上覆盖后仍读旧 inode
 *        且不报错，Windows 上覆盖会直接失败。旧版本文件应在本命令返回成功后再删除。
 */
export interface SetThreatDatabaseRequest {
    path?: string;
    enabled: boolean;
}
/** SetThreatDatabase 响应 data。 */
export interface SetThreatDatabaseResponse {
    path?: string;
    enabled: boolean;
}
/** CheckMaliciousDomain 请求 data — 查询标准化 hostname 是否命中恶意域名 DB。 */
export interface CheckMaliciousDomainRequest {
    hostname: string;
}
/** CheckMaliciousDomain 响应 data。未命中时字符串为空。 */
export interface CheckMaliciousDomainResponse {
    malicious: boolean;
    requestedDomain: string;
    matchedDomain: string;
    label: string;
    mainDomainMatch: boolean;
}
/**
 * GetRevision 请求 data — 空请求。查询规则库当前版本号。
 *        cli 侧决策缓存（decide_network 结果 per-host 缓存）定期探测：
 *        revision 不变 → 缓存条目继续有效；变化 → 全量失效。
 *        这是拉取式探测，无推送；探测频率由 cli 侧控制（250ms 级）。
 */
export interface GetRevisionRequest {
}
/**
 * GetRevision 响应 data — 规则库全局版本号（每次 CRUD 自增）。
 *        注意是 store 级：任何 session 的规则变更都会自增（跨 session 失效
 *        是正确性无损的过度失效，CRUD 频度低）。
 */
export interface GetRevisionResponse {
    revision: number;
}
/** GetRules 请求 data — 查询当前所有规则(四类 + 开关状态)。 */
export interface GetRulesRequest {
    sessionId?: string;
}
/**
 * 威胁域名库当前生效状态（GetRules 回带；SetThreatDatabase 的读回面）。
 *        center 纯内存——重启即丢，宿主据此判断是否需要重推（E1/E2 重灌义务）。
 */
export interface ThreatDatabaseState {
    enabled: boolean;
    path?: string;
}
/**
 * 文件虚拟化 scope，与 tsbx JSON 的 vfs.scopes 条目同形（落点只由它与 default_mode 决定，无工作区概念）。
 *        mode 取值 redirect / passthrough；scope 首条命中，未命中取 default_mode。
 */
export interface VfsScope {
    path: string;
    mode: string;
}
/**
 * SetRulesConfig 下发 / GetRules 回显的文件虚拟化配置。
 *        【弃用】旧入口：作为 box 解析的第 3 层保留（既没有会话显式选择、也没有设置缺省时生效；
 *        enabled=true 时为会话惰性创建 perSession box），写入、持久化与回显语义不变，
 *        不再增加新字段。新接入请用 sandbox.box.* / sandbox.session.set_box。
 */
export interface VfsConfig {
    enabled: boolean;
    default_mode: string;
    scopes: VfsScope[];
}
/**
 * GetRules 响应 data — 四类规则清单 + 开关状态。
 *        modifyBackupEnabled(五轮 CR#3 定案)= 该 session 是否经
 *        sandbox.backup.enable_modify_backup 显式开启过备份(per-session 覆盖表),
 *        不回退进程默认——SetConfig 改默认不点亮未 enable session 的判定位。
 *        宿主 UI 注意(五轮 CR#6):这是 session 态字段,勿当全局开关展示;
 *        需要全局配置态时走独立 config 查询(或拆字段,挂第二步)。
 *        httpIntercept/threatDatabase 为进程级全局状态（非 per-session），
 *        回显当前生效配置——宿主重连同步与配置页展示的读回面。
 *        networkStrictMode（genie/genie#122764）为**两级模型**的读回面：
 *        回显该请求 session 的**生效值**（会话覆盖优先，否则回落进程默认）。
 *        进程默认值不回显——它由宿主自己持有并下发，需要时用**不带 session**
 *        （信封 session_id 与 data.sessionId 都为空）发 GetRules，回显即为进程默认，
 *        无需恒定回显新字段。⚠️ 带 session 调用读到的是该 session 的生效值，
 *        不是进程默认——拿它当全局值保存，会把某个会话的覆盖写成进程默认。
 *        注意保存时必须**带 session** —— 不带 session 的写会改**进程默认**，
 *        影响所有未设覆盖的会话（老宿主行为兼容，但新 UI 不应默认走这条路）。
 *        vfs 为进程级全局文件虚拟化配置的当前值（center 持久化，真相在
 *        center，故回显；scope 路径为业务下发的原值，未展开占位符）。仅 Windows
 *        有执行面，只影响之后新启动的命令。
 *        windowsIsolationBackend 为 Windows 原生隔离当前实际启用的后端（只读生效态，
 *        由 advancedInterception 总开关 + 主机 PSEC 能力探测 + 可选启动测试档位决定）；
 *        仅 Windows 填充，非 Windows 或主机能力探测失败时缺省；只影响后续新建进程。
 */
export interface GetRulesResponse {
    fileRules: FileRuleItem[];
    networkRules: NetworkRuleItem[];
    machRules: MachRuleItem[];
    cmdRules: CmdRuleItem[];
    modifyBackupEnabled: boolean;
    autoGrantEnabled: boolean;
    forbiddenProgramRules: ForbiddenProgramRuleItem[];
    httpIntercept?: HttpInterceptConfig;
    threatDatabase?: ThreatDatabaseState;
    networkStrictMode?: boolean;
    vfs?: VfsConfig;
    macosInjection?: boolean;
    whiteProcess?: WhiteProcessRuleItem[];
    recyclebinEnabled?: boolean;
    windowsIsolationBackend?: WindowsIsolationBackend;
}
/** 注入豁免条目。路径通配与命令行正则按 AND 组合，不覆盖禁运/命令拒绝。 */
export interface WhiteProcessRuleItem {
    path?: string;
    commandline?: string;
}
export interface RemoveFileRuleResponse {
    removedCount: number;
}
export interface RemoveNetworkRuleResponse {
    removedCount: number;
}
export interface RemoveMachRuleResponse {
    removedCount: number;
}
export interface RemoveCmdRuleResponse {
    removedCount: number;
}
export interface SetFileRulesResponse {
    removedCount: number;
    addedCount: number;
}
export interface SetNetworkRulesResponse {
    removedCount: number;
    addedCount: number;
}
export interface SetMachRulesResponse {
    removedCount: number;
    addedCount: number;
}
export interface SetCmdRulesResponse {
    removedCount: number;
    addedCount: number;
}
export interface RemoveForbiddenProgramResponse {
    removedCount: number;
}
export interface SetForbiddenProgramsResponse {
    removedCount: number;
    addedCount: number;
}
/**
 * bidirectional：cli 侧消费 center 响应时需反序列化（同 DecisionReason）。
 * 命中规则摘要（匹配素材分层，不散落 record 顶层）。命中类来源
 *        （rule / http_intercept / forbidden_program / dangerous_url——pattern
 *        分别为规则 pattern/target/program 名/域名）时填充；RULE_MISSING
 *        （无任何命中，兜底策略）时整个子结构缺省（结果由 record.action 表达）。
 */
export interface MatchedRuleInfo {
    /**
     * 命中规则的原始标识串（零加工透传，规则列表 join key —— 宿主规则清单显示
     * 什么就回什么，可按 pattern 回找/编辑命中规则）：file=original_path（用户
     * 下发 path 原文，目录 \** 增强与占位符展开不回显；** 兜底裁决时为兜底规则
     * 原文，通常即 "**"）；network=endpoint 原文；cmd=cmd 主字段（args 不拼接）。
     */
    pattern?: string;
    /**
     * 规则自带的原因文本（当前仅 cmd_rules 的 reason 字段有值，file/network
     * 规则模型无 reason 字段，缺省）。
     */
    ruleHint?: string;
    /**
     * 命中规则所属层（enterprise/temp/global/session/auto_grant）。
     * 授权申请资格不按 category 分支（决策 #15：仅 ask 触发，一切 deny 静默
     * 失败），category 仅作审计/展示（规则列表 join key 的一部分）。
     */
    category?: RuleCategory;
    /** 宿主提供的不透明规则身份；沙箱仅随实际胜出规则透传，不用于裁决。 */
    ruleRef?: string;
}
/**
 * DLP 拦截的请求事实。仅 sandbox-cli 内嵌网关解密后由 DLP worker 判定拦截
 *        （domain=network、reason=sensitive_info）时填充，供宿主审计中心展示
 *        「哪个 URL、哪个文件、怎么命中」；命中规则名在 record.sensitiveItems[].ruleName。
 *        URL 去掉 query 与 fragment（可能带 token），不带请求正文。
 */
export interface DlpRequestInfo {
    url?: string;
    method?: string;
    filename?: string;
    hitVia?: string;
}
/**
 * bidirectional：cli 侧消费 center 响应时需反序列化（ProcessExit 统一决策记录
 * 透传链路，见 docs/process-exit-block-record-unification-design.md §4.4）。
 * 决策响应统一记录（原 BlockRecord，2026-08-21 评审优化更名）——
 *        allow/deny/ask **全态必返**（Decide* 响应 decisionRecord 恒有值，
 *        审计闭环不分态），action 内嵌进 record：脱离响应上下文转发
 *        （audit_shmem / ProcessExit）后仍可判态，业务侧据 action 即知为何，
 *        reason 无需分态值。
 *        结构：action（裁决本体，allow|deny|ask）+ domain（来源裁决入口）+
 *        reason（成因，center 权威值域）+ matchRule（命中规则摘要）。
 *        allow 的 record：reason 为命中类（命中 allow 规则）或 RULE_MISSING
 *        （fail-open 放行，如 network 空库）；matchRule 随命中填充。
 *        演进说明（error_code/error_description 模式）：reason 枚举即
 *        error_code（机器可 switch，center 权威定义，见枚举 doc）；matchRule
 *        的 ruleHint/pattern/category 承担 error_description 角色（人读 +
 *        规则列表 join key）。接线前的待启用值（http_intercept /
 *        forbidden_program / dangerous_url）由判定层接入时逐个点亮，单测锁死
 *        「当前判定层实际产出值集合」防漂移。
 *        例外路径（sandbox-exec 静态 profile）：本地拦截无 center 判定上下文，
 *        消费侧（sandbox-cli）从后置日志拿到被拦文件后回放一次 center
 *        Decide* 请求获得权威 record（Phase 2 接入项）。
 *        授权申请资格由消费端按设计文档 §1.3 契约从 record.action 推导（仅
 *        ask 触发申请，一切 deny 静默失败），不上 wire。
 */
export interface DecisionRecord {
    action: RuleAction;
    domain?: DecisionDomain;
    reason?: DecisionReason;
    /** 命中规则摘要：命中类来源时填充，RULE_MISSING 时缺省。 */
    matchRule?: MatchedRuleInfo;
    /**
     * 实际资源事实：与 matchRule（命中规则摘要）分离，供 ProcessExit 脱离请求
     * 上下文后仍能精确审批、展示和审计。字段按 domain 选择性填充。
     */
    path?: string;
    destinationPath?: string;
    operation?: DecisionOperation;
    host?: string;
    port?: number;
    scheme?: string;
    /**
     * 决策时点的敏感检测命中明细：仅 reason=SENSITIVE_INFO（decide_file 按需检测，
     * allow→ask 升级路径）时填充，元素结构与 DetectSensitiveInfoResponse.detectedItems
     * 同源（DetectedItem：明文+规则名+来源+加密能力）。无时效快照（展示/分流素材）。
     * 通道边界（v6 设计 docs/decide-file-sensitive-items-passthrough-design.md §3.9）：
     * 仅完整 record JSON wire（同机已鉴权 client，先例 detect 响应本就在送明文）；
     * 不进 shmem 定长事件（Windows 折叠路径无此键，cli 上 wire 前经 DETECT 缓存补全）；
     * 不进任何日志；不截断（1MB 检测上限天然上界）。
     */
    sensitiveItems?: DetectedItem[];
    /**
     * Notify 受理凭证：center 在 decide_file 命中时铸造并登记 PendingDetections
     * （TTL 5min，claim 一次性）；cli 在 ProcessExit 上 wire 前统一刷新（缓存命中重铸，
     * 保新鲜）；上层 NotifyEncryptionChoice 直接携带。
     * **同文件多条记录共享同一 id（按 path 去重契约）**：一次命令内同文件 N 次读
     * 产生 N 条 ask 记录，cli 补全按 path 去重后回填同一 id——Notify claim 一次性
     * 消费，上层必须**按 path 维度确认并 Notify 一次**（逐条 Notify 时第二条必然
     * claim 失败，属预期拒绝而非错误）。
     */
    detectionId?: string;
    /**
     * 记录组装来源（2026-09-16 新增）——**record 可信度判别**，与 reason 正交
     * （reason=为什么被拦，source=字段是谁算出来的）。见 DecisionRecordSource 值域：
     * center_rule / syslog_deny 的 operation 维度权威（内核或判定层给出），
     * cli_synthesized 的是 cli 从 SBPL 文本反推的推定值——下游**不得**据后者做按维
     * 回查/审批归因，应以 path 为主体改按 Read 维裁决。缺省（不传）等价
     * center_rule（老 client 兼容）。
     */
    source?: DecisionRecordSource;
    /**
     * DLP 拦截的请求事实（2026-11-05 新增）：仅 network 域 DLP worker 拦截时填充，
     * 其余路径缺省。见 DlpRequestInfo。
     */
    dlp?: DlpRequestInfo;
}
/**
 * 原生 NtCreateFile 参数直通（Windows 专用）。
 *        **为什么需要**：从 op 或 FileOpenIntent 反推打开参数，表达不了共享、
 *        同步性、扩展创建、新建 SD 等原生语义，代开出来的对象与原生打开不一致。
 *        tsbx 在 NT 层拿到的是调用方的原始参数，原值整组交给 center 重放。
 *        **只在 Windows 出现**：tsbx 把原始 NtCreateFile 参数原值填入本结构、挂在
 *        FileOpenIntent.nt_create_params 上。center 在 Windows 入口由原值派生并
 *        覆写 FileOpenIntent 的 1–16 号字段（见 handle_decide_file 的派生段），
 *        三端共用的判定代码照旧读这些字段；Windows broker 只按原值以 NtCreateFile
 *        执行，不带本结构的 Windows 代开请求不予代开。
 *        Linux/mac 永不填本字段（结构体只由 center/tsbx 构造，不被字面量穷举）。
 *        **GENERIC_* 展开**：desired_access 须由 tsbx 先按 IoGetFileObjectGenericMapping
 *        展开（center 不再二次猜），MAXIMUM_ALLOWED 原样保留（broker 以它打开再降权）。
 *        ea / security_descriptor 用 base64（与 new_object_dacl 同编码，codegen 不支持
 *        bytes 原语）：ea 为原始 EA 缓冲，置位 FILE_CONTAINS_EXTENDED_CREATE_INFORMATION
 *        时 tsbx 须先按 EXTENDED_CREATE_INFORMATION 解析，把其中真正的 EA 填进来——
 *        结构里的指针属于调用方进程，不能原样传给 center；
 *        security_descriptor 为自相对 SD：含 SACL 的不代开（center 身份写 SACL 会越权），
 *        属主由 center 核对，只接受请求方令牌能指定的属主。
 *        deadline_tick_ms 为 GetTickCount64 基准的**绝对**截止时刻（跨进程同机可比；
 *        传剩余毫秒会被排队时间吃掉）。center 在创建/截断/DOC/投递等副作用前检查，
 *        过期即放弃——调用方已按超时返回，再执行就是一次没人知道的副作用。
 */
export interface NtCreateParams {
    desiredAccess: number;
    createDisposition: number;
    createOptions: number;
    shareAccess: number;
    fileAttributes: number;
    ea?: string;
    securityDescriptor?: string;
    inherit?: boolean;
    objectAttributesFlags?: number;
    deadlineTickMs?: number;
    allocationSize?: number;
    extendedCreateFlags?: number;
    extendedCreateLength?: number;
    dualOplockKeys?: string;
}
/**
 * 打开意图 — 「以什么语义打开」的跨平台表达，代开专用。
 *        **Windows 上的角色**：请求方必须带 nt_create_params（原生参数原值），
 *        center 入口据它派生并覆写 1–16 号字段，本结构只作判定与备份编排用的
 *        语义摘要（会不会截断、新建、关闭即删等），真正的打开按原值重放。
 *        下文按字段讲的语义对 Linux/mac 将来的代开实现同样适用。
 *        **为什么必须有**：center 若只按 op 推导打开参数，会静默破坏调用方语义。
 *        最典型的是 fopen(path, "w")：它要求**截断**，而按 op=write 推出的
 *        「不存在则创建、存在则打开」不截断——调用方从头写一遍，旧文件的尾巴
 *        留在那里，是静默的数据损坏。同理 O_EXCL / FILE_CREATE 要求「已存在即
 *        失败」，不表达就会把该报冲突的地方开成成功。
 *        用意图而非某一平台的原生常量，因为三端可互译：
 *          - POSIX：truncate=O_TRUNC，create_if_missing=O_CREAT，
 *            fail_if_exists=O_EXCL；
 *          - Windows CreateDisposition：
 *            FILE_OPEN         → 全 false
 *            FILE_CREATE       → create_if_missing + fail_if_exists
 *            FILE_OPEN_IF      → create_if_missing
 *            FILE_OVERWRITE    → truncate
 *            FILE_OVERWRITE_IF → truncate + create_if_missing
 *            FILE_SUPERSEDE    → replace_existing（+ create_if_missing）：存在则
 *              删除重建（文件 ID 换新、ACL 与属性重新生成），center 以
 *              NtCreateFile(FILE_SUPERSEDE) 一次原子完成，见 replace_existing。
 *        缺省（字段不出现）等价于全 false，即「打开已存在的**文件**，不创建不
 *        截断」——最保守的一档，不产生任何副作用。
 *
 *        **directory 与 delete_on_close 为何也必须在这里表达**：这两项与 truncate
 *        同类——不表达就静默做错事，而且错得比截断更隐蔽：
 *          - 不表达 directory，center 只会用「开文件」那套原语，把一个**普通文件**
 *            建在目录该在的位置。调用方拿到成功的返回值，之后往里建子项全部失败，
 *            现场离病根很远。
 *          - 不表达 delete_on_close，代开回来的凭据不带删除权，调用方关闭句柄时
 *            什么也不会发生：一次删除**静默地没发生**，而调用方已按删成功继续走。
 *        隔离态下调用方**没有**「不走代开」这个退路（本进程的令牌打不开目标），
 *        所以「有此要求的调用方不应走代开」对这两项不成立，只能由契约承载。
 *        **wants_* 三位：凭据的权限面按调用方所求给，不由 center 按 op 猜**。
 *        op 是**判定**维度（读/写/删/改名），不是访问面：同一个 op=write 底下，
 *        调用方可能只要改属性、只要删除权、或真的要写数据。center 若按 op 推
 *        （write → 读写权），会同时犯两个错，且两个错都实测过：
 *          - **该给的没给**：`DeleteFileW` 的 disposition 那条路只要
 *            `DELETE|FILE_READ_ATTRIBUTES`（实测 access=0x00010080），判定收敛成
 *            op=write 后拿到的却是读写权、没有 DELETE。凭据上设不了删除标记，
 *            隔离态下删除全线失败。
 *          - **不该给的给了**：同一次调用方一位写数据的权都没要，却拿到
 *            `GENERIC_WRITE`。规则许了 write 故不构成提权（调用方本可以直接
 *            要写权），但凭据的权限面比调用方所求宽，是不必要的暴露面。
 *        三位都缺省（旧调用方不填）时，center 回落到按 op 推导的老口径，故新增
 *        本组位不改变既有调用方行为。
 *        与 delete_on_close 的分工：本组说的是「句柄要带哪些权限」，
 *        delete_on_close 说的是「关闭时做什么」。要删除权但不要关闭即删的调用方
 *        （disposition 那条路）只置 wants_delete。
 *        **打开时定死的属性（9–16 位）**：重解析点跟随、目录性、共享模式、同步/
 *        异步、新建对象的 DACL、SUPERSEDE 都是文件对象打开那一刻定下、事后改不了
 *        的属性，请求方不能用自己的受限令牌重开补齐，只能由 center 打开时带上。
 *        全部 @default（缺省 false / 不出现 = 现行为），旧调用方不填即不变。
 *        op=delete（身份句柄）只取 no_follow / non_directory / delete_on_close /
 *        deny_shared_*，其余置位按契约违规拒绝。
 */
export interface FileOpenIntent {
    truncate: boolean;
    createIfMissing: boolean;
    failIfExists: boolean;
    directory: boolean;
    deleteOnClose: boolean;
    wantsWriteData: boolean;
    wantsWriteAttributes: boolean;
    wantsDelete: boolean;
    noFollow?: boolean;
    nonDirectory?: boolean;
    denySharedRead?: boolean;
    denySharedWrite?: boolean;
    denySharedDelete?: boolean;
    asyncIo?: boolean;
    newObjectDacl?: string;
    replaceExisting?: boolean;
    ntCreateParams?: NtCreateParams;
}
/**
 * DecideFile 请求 data — 单 operation 判定，一次询问一条路径。
 *        path 为归一化路径；op 为操作类型（FileOp 枚举），是判定维度映射的
 *        唯一依据（映射表见 DecideFileResponse）。
 *        skip_sensitive_detect：查询类调用方（规则匹配测试面板等「只查裁决、
 *        不执行」场景）传 true——跳过按需敏感检测（不读文件、不 spawn
 *        betterleaks、不升 ask）与 auto_grant 自产物登记副作用。缺省 false
 *        保持执行面语义不变（tsbx/cli 热路径不传）。
 *        **rename 双路径契约（决策 #18/#25，CR 三轮 A 案落地）**：op=rename 时
 *        path=源（判 delete 维度）、dstPath=目标（判 write 维度），两路径各自
 *        匹配规则后按 severity 取最严聚合；**dstPath 缺省 fail-closed 整体拒**
 *        （目标不可判即不可 rename，宁拒不松）。
 *        target_exists 为 **dstPath 侧**的 hook 时点存在性事实（rename 的
 *        BACKUP 分流按目标是否已存在；单路径 op 亦为本路径事实）：write+
 *        不存在→CREATE_ONLY 候选（auto_grant 自产物登记依赖此区分——误把
 *        覆盖当新建会给受保护文件登记全维度授权，提权风险）；write+存在+
 *        backup 开→BACKUP；缺省 fail-closed 当已存在（真新建被当改写仅损失
 *        直通优化，不损失安全）。
 *        **代开 vs 代做（两条不同的路子，勿混）**：沙盒被 OS 层隔离
 *        （Windows 受限令牌 / BaseContainer）后，进程 token 对目标无访问权——
 *        规则判 allow 它自己也办不成。补救有两条：
 *          - **代开**：center 取得访问权后签发**访问凭据**（fileToken）给沙盒，
 *            后续读写仍由沙盒自己做。适用于「拿到凭据就能继续」的语义，即
 *            read / write。
 *            有两个入口，语义完全一致：独立命令 IssueFileToken 是**通用入口**；
 *            本消息的 need_file_token 是**内联优化**，在本来就要判定的路径上
 *            顺带把凭据带回，省一次往返。已有判定结论的路径（本地快照命中、
 *            决策缓存命中）不该为了拿凭据再走一遍判定，走独立命令。
 *          - **代做**：center **直接执行**整个操作，不返回凭据。适用于
 *            rename、删除进回收站、写前备份这类一步到位的复合操作——它们靠
 *            一个句柄办不成（rename 要目标目录权限与原子性，回收站要 shell
 *            语义）。故 op=rename/delete **不代开**（详见
 *            DecideFileResponse.file_token 的 op 支持度）。
 *            代做走 DelegateFileOperation（本域，与 IssueFileToken 并列）；写前备份是
 *            更早就有的另一条代做（backup 域 modify_backup），它早于隔离需求存在。
 *            **历史留档**：RECYCLEBIN 原本只是 FileModifier 的一个位，重定向动作
 *            由 **tsbx 自己**执行（MoveToRecycleBin → SHFileOperationW）。那在受限
 *            令牌下会失败，且失败被 fg::Execute 翻成 Deny——放行的删除会变成拒绝。
 *            DelegateFileOperation 就是为补这个洞而加的。
 *        need_file_token 的判据放在请求侧而非 center 侧，是因为 center 不掌握
 *        会话的隔离臂信息（ProfileExecParams 不含该维度），只有发起方自己知道
 *        当前 token 打不打得开。
 *        file_token_recipient_pid 同理由请求方自报，且它是**接收方**而非调用方——
 *        两者会分离（Linux 上发起询问的是 cli 内的 seccomp supervisor 线程、需要 fd 的是被管
 *        进程），故不命名为 caller。**连接层拿不到真实发起方**：Windows 的
 *        GetNamedPipeClientProcessId 返回创建客户端端点的进程，句柄一旦被继承
 *        就仍报原创建者；沙盒还能再起子进程、子进程也会发起询问，靠连接身份
 *        既不准也不完整。
 *        安全边界因此落在 **session** 上而非进程身份：可代开的文件集合始终由
 *        本会话规则裁定，file_token_recipient_pid 只决定投递给谁。残余风险是被攻破
 *        的沙盒谎报 pid，把一个本会话已放行的句柄塞进同用户的其他进程——有界
 *        （对自身无增益，且句柄值攻击方不可见），接受。
 *        历史字段留档：access_mask（字段号 2）已移除（op 语义化后全面冗余：
 *        判定聚合与 modifier 计算均由 op 表达）。
 */
export interface DecideFileRequest {
    path: string;
    op: FileOp;
    dstPath?: string;
    targetExists?: boolean;
    skipSensitiveDetect?: boolean;
    needFileToken?: boolean;
    fileTokenRecipientPid?: number;
    openIntent?: FileOpenIntent;
    doInlineBackup?: boolean;
    decideOnly?: boolean;
    landing?: string;
    processChain?: string[];
    requestReadLease?: boolean;
}
/**
 * DecideFile 响应 data — 单 operation 判定的明确结论。
 *        action 为 op→维度映射（read→read / write→write / delete→delete /
 *        rename→源路径 delete + dstPath write，两路径各自判）按 severity 取
 *        最严（deny>ask>allow）的单一裁决；rename 任一维度非 allow 即整体拒
 *        （含 dstPath 缺省的 fail-closed 拒）。ask 执行侧 fail-closed 折 deny
 *        （tsbx 热路径不交互），宿主按 ask 发起授权申请（设计文档 §1.3）。
 *        modifier 为 FileModifier bitmask（backup/recyclebin/create_only；
 *        rename 的 BACKUP 按 dstPath 侧 target_exists 分流）。
 *        decisionRecord 全态必返（allow 也返回，审计闭环不分态）；record.action
 *        与顶层 action 同值（record 内嵌判态，转发后可独立消费）。
 *        file_token 为**代开产物**：请求带 needFileToken 且本次判 allow 时，
 *        center 在响应前取得对目标的访问权，本字段回带一张**访问凭据**。
 *        **凭据对协议不透明，但不对 guest 不透明**——这条边界要拿准：协议层
 *        不定义内容结构、不解释也不校验，由平台配对的产出方与消费方各自约定
 *        编码；但消费方必须认得自己平台那一种。Windows 上 guest 非得把十进制
 *        串解析成 HANDLE 才能用，谈不上「不解析」。故约束是「**跨平台代码**不得
 *        解析本字段」，不是「任何人都不得解析」。
 *        三端的凭据实体与投递方向都不同（详见下方平台支持度）：
 *          - Windows：DuplicateHandle 进目标进程后的句柄值，十进制无符号。宿主推。
 *          - Linux：经 SCM_RIGHTS + ADDFD 注入被管进程后的 fd 号。宿主推。
 *          - macOS（未落地）：sandbox_extension_issue_file 签发的 extension token，
 *            由 guest 自行 sandbox_extension_consume 兑付。**guest 自取、无投递
 *            动作**，故 fileTokenRecipientPid 对该形态不适用。
 *        选 string 而非整数正是为此：整数只装得下前两种。
 *        **与设计稿的关系**：本设计取代 guest-ipc 统一设计稿 §4.1 的
 *        FileTokenRequest。该稿给 Windows 设计的 token 是「center 记账
 *        (session,path,op,nonce)、tsbx 校验后**放行原调用**」，而放行意味着让原始
 *        NtCreateFile 继续走内核——受限令牌下内核直接 ACCESS_DENIED，center 记的
 *        账内核不认。该稿全文未涉及受限
 *        令牌/BaseContainer，其前提是「进程持完整权限、hook 只做策略层」。前提
 *        变了，凭据就必须**携带真实访问权**（Windows 即句柄），而不能只是一条
 *        放行记录。名字仍沿用 token，因为它不承诺实体形态，能同时容纳 macOS 的
 *        extension token——那一种恰恰是内核认账的真凭据。
 *        契约要点：
 *          - 本字段是**内联优化**（省一次往返）；通用入口是独立命令
 *            IssueFileToken，两者代开语义完全一致。已有判定结论的路径不必为了
 *            拿句柄再走一遍判定。
 *          - 投递目标由请求的 fileTokenRecipientPid 指定；可代开的**文件集合**由
 *            本会话规则裁定（安全边界在 session，理由见 DecideFileRequest）。
 *          - 仅 action=allow 代开；deny/ask 不代开（键不出现）。ask 的授权闭环
 *            走宿主审批，此时代开等于绕过审批放行。
 *          - **op 支持度**：只有 read/write 代开。delete/rename 属「代做」语义
 *            （见 DecideFileRequest），靠一个句柄办不成，走 center 直接执行的
 *            接口，本字段对它们恒不出现。
 *          - 代开失败（打开失败/复制失败/平台不支持）时键不出现，**不改变
 *            action**——请求方按「无代开」走自己的原路径，失败不升级为拒绝。
 *          - 句柄所有权移交请求方，由其负责关闭；center 不保留副本。
 *          - **打开语义由 openIntent 表达，不由 op 推导**。access 仍按 op 取
 *            （read→只读，write→读写），但「创建/截断/独占」三项必须由请求方
 *            明说，否则 center 按最保守的一档（打开已存在、不创建不截断）开。
 *            这是刻意的：让 fopen("w") 这类要求截断的调用方**必须**表态，而不是
 *            由 center 猜——猜错就是静默的数据损坏（详见 FileOpenIntent）。
 *          - **CREATE_ONLY 由 center 在这次打开上强制兑现**：本次 modifier 含
 *            CREATE_ONLY 时，center 覆盖 openIntent 为「独占创建」
 *            （createIfMissing + failIfExists，清掉 truncate），即 POSIX
 *            O_CREAT|O_EXCL / Windows FILE_CREATE。请求方声明的 truncate 一律
 *            不生效。**为什么必须由 center 做**：CREATE_ONLY 是本次判定的产物，
 *            请求方在发问时还不知道，其 openIntent 只能反映自己的原始意图；
 *            若照原样开，一个 FILE_OVERWRITE_IF 的请求就会在「判定说只许新建」
 *            的同时把已存在的文件截断掉。
 *            这也是**唯一**能免疫 TOCTOU 的做法：CREATE_ONLY 的判据
 *            （targetExists）是请求方在 hook 时点探测的，探测与打开之间目标随时
 *            可能被创建；把独占约束下沉到 center 真正那一次打开，由内核原子裁决，
 *            探测不准最多让判定偏保守，破坏不了数据。
 *            冲突（目标已存在）不是错误而是**调用方操作的正常结果**：以
 *            fileTokenError=ALREADY_EXISTS 如实回报，请求方据此还原平台原生的
 *            冲突码（Windows STATUS_OBJECT_NAME_COLLISION / POSIX EEXIST）。
 *            请求方的 openIntent 本身不含 createIfMissing 时不代开（该请求不可能
 *            是真新建，与 CREATE_ONLY 语义相斥），同样以 ALREADY_EXISTS 回报。
 *            createIfMissing 会真的在磁盘上创建文件，是可观测副作用：一次询问
 *            即便调用方随后没写入，也会留下空文件。
 *            仍**不复刻**发起方完整的 NtCreateFile 语义（共享模式、SUPERSEDE 的
 *            删除重建语义、备用数据流），有此要求的调用方不应走代开。此处**不含**
 *            目录与 delete-on-close：那两项由 openIntent 承载，理由见 FileOpenIntent。
 *          - 实际处置由 fileTokenOutcome 回报（新建/打开既有/截断），调用方
 *            据此还原平台原生的处置结果码；自己从 openIntent 是推不出来的。
 *          - **modifier 义务不因代开而豁免**：响应可能同时带 BACKUP 位与
 *            fileToken，调用方拿句柄直接写**不得**跳过写前备份（tsbx hook 层
 *            在需要备份时主动调 center 代做）。现阶段依赖调用方诚实遵循，
 *            center 不强制——安全边界问题挂账，另线处置。
 *        平台支持度。分歧的根子是「发起询问的」与「需要句柄的」是不是同一个
 *        进程：
 *          - Windows 已实现。两者同一：沙盒进程经 tsbx hook 自己发问、自己要
 *            句柄；DuplicateHandle 又只要求 PROCESS_DUP_HANDLE，任何进程都能
 *            持有，故 center 一步投递到位。
 *          - Linux 暂未实现，但路线明确。两者不同一：沙盒进程发的是裸 openat，
 *            被内核挂起，代它发问的是 sandbox-cli 进程内持有 notify fd 的
 *            seccomp supervisor 线程（注意是 cli 内的线程，不是独立进程，更不是
 *            center）。往被挂起进程塞 fd 只有 SECCOMP_IOCTL_NOTIF_ADDFD 一条
 *            路，而该 ioctl 打在 notify fd 上——那个 fd 就是能力本身，只有
 *            supervisor 持有，center 拿不到也不该拿（传过去等于交出监管权）。
 *            故形状必然两段：center 开 → fd 经 SCM_RIGHTS 随应答交给 supervisor
 *            → supervisor 用 ADDFD 注入被管进程。判据与本字段语义都不变，分歧
 *            只在最后一跳。另注：Linux 放行走 USER_NOTIF CONTINUE，内核在原
 *            进程上下文继续执行 openat，进程以自己的身份开——故代开只在「规则
 *            判 allow 但路径没挂进 mount namespace」时才需要（典型是运行期动态
 *            授权），不像 Windows 受限令牌那样恒需要。
 *          - macOS 不涉及，且不同于「暂未实现」：静态 SBPL 在 spawn 前一次性
 *            生成，运行期根本不发 decide_file，没有决策点可挂。要代开得先有一层
 *            运行期拦截机制（NetworkExtension/FileProvider 已退役），是另一个
 *            工程，不是补个实现。
 *        待定（不阻塞本期）：代开/代做究竟该由 center 还是 cli 承担。Linux 上
 *        句柄无论如何要经 cli 的 supervisor 转一手，那么「center 开完传给 cli 再
 *        进沙盒」与「cli 直接开」孰优？Windows 同理（cli 也有条件直接开）。当前
 *        选 center，因为规则权威在 center、不愿把判定与执行拆到两个进程；但若
 *        将来 cli 侧承担更多执行职责，此处需重新权衡。
 *        **已知缺口：句柄孤儿窗口**。代开是「响应前先投递、名义值随响应回」，
 *        故响应若超时/断连丢失，句柄已在接收进程句柄表里、但无人知其值，直到
 *        该进程退出才随之释放。三端并不同构：
 *          - Windows（DuplicateHandle）：真有此窗口——push 进目标进程后内核不
 *            做任何回收，是三者中唯一需要自己兜底的。
 *          - Linux（SCM_RIGHTS / seccomp ADDFD）：内核侧自带兜底——SCM_RIGHTS
 *            的 fd 若接收方始终不收，随 socket 缓冲丢弃由内核关闭；ADDFD 配
 *            SECCOMP_ADDFD_FLAG_SEND 时 fd 直接作为被拦截系统调用的返回值，
 *            投递与应答原子完成，不存在中间态。
 *          - macOS：不涉及（不发 decide_file）。
 *        同类项目的做法：Windows 沙箱（如 Chromium 的 broker）同样是 broker 侧
 *        DuplicateHandle 进目标再回值，对该窗口的处置是**接受泄漏、以进程生命
 *        周期为界**，并把复制放在应答前的最后一步把窗口压到最小——沙盒进程本
 *        就短命且被 Job 兜底回收，为此加一轮 ack/账本不划算。本实现取同一口径。
 *        若将来要收紧，方向是 center 侧维护待确认句柄账本 + 请求方回执，超时
 *        未回执则由 center 用 DUPLICATE_CLOSE_SOURCE 反向关闭；代价是每次代开
 *        多一轮往返，需权衡。
 *        历史字段留档：read/write/delete_action（字段号 1~3）与 extra_info
 *        （字段号 5）已移除（单 action 化 + 审计素材结构化收编进 decisionRecord），
 *        字段号空缺不复用。
 */
export interface DecideFileResponse {
    action: RuleAction;
    modifier: number;
    decisionRecord: DecisionRecord;
    fileToken?: string;
    fileTokenOutcome?: FileOpenOutcome;
    fileTokenError?: FileTokenError;
    inlineBackup?: string;
    fileTokenNativeStatus?: number;
    fileTokenInformation?: number;
    nativeWriteScope?: NativeWriteScope;
    readLease?: LinuxReadLease;
}
/** Linux 文件读许可。没有目录前缀时，仅限已判定的路径；不保存文件存在性或内容。 */
export interface LinuxReadLease {
    ownerPid: number;
    generation: string;
    directory?: string;
}
/**
 * Windows standard 无备份模式下，Center 随 decide_file 允许回包附带的目录级本地写许可。
 *        仅代表「某已锚定真实 NT 子树内当前无需备份、无需新建登记、无子规则阻断的常规写许可」。
 */
export interface NativeWriteScope {
    rootNtPath: string;
    readAlsoAllowed: boolean;
    mappingName: string;
    centerPid: number;
    centerCreatedAt: number;
    slot: number;
    globalEpoch: number;
    sessionEpoch: number;
    matchedPattern?: string;
    ruleRef?: string;
    category?: RuleCategory;
    createOnlyIfMissing: boolean;
    ruleHint?: string;
}
/**
 * DecideFileBatch 请求 data — 批量逐项判定，一次 IPC 承载 N 条单条请求。
 *        每项与 DecideFileRequest 逐字同构；per-item 独立判定，单项失败不影响
 *        其它项（无事务语义）。center 端每项完整复用单条处理（判定/副作用/
 *        审计语义逐字同构），批量收益来自 IPC 往返合并。上限 128 项/帧。
 */
export interface DecideFileBatchRequest {
    items: DecideFileRequest[];
}
/**
 * DecideFileBatch 响应 data — 与请求 items 等长、按序对齐。
 *        成功项 result 为单条 DecideFileResponse 的原样内嵌（审计字段不丢）；
 *        失败项 result 键不出现且带 error。
 */
export interface DecideFileBatchResponse {
    items: DecideFileBatchItem[];
}
/** DecideFileBatch 响应单项：成功 = 完整单条响应，失败 = error（两者互斥）。 */
export interface DecideFileBatchItem {
    result?: DecideFileResponse;
    error?: string;
}
/**
 * IssueFileToken 请求 data — 已弃用；保留兼容，请改用 decide_file + needFileToken。
 *        **已弃用**：tsbx 不再调用，快路径需要代开与「延后代开补救」的补请求一律
 *        改发 decide_file（带 needFileToken、doInlineBackup）。协议与 handler 保留
 *        不动；open_intent 原样透传，NtCreateParams 挂在其内。本消息只有 path/op/
 *        pid/open_intent 四个字段，do_inline_backup、target_exists 在入口一层就丢了，
 *        截断型代开会先截断后备份，这正是弃用它的原因，不再补齐。
 *        与 DecideFile 的内联代开（needFileToken）**语义完全一致**，差别只在
 *        入口：本命令是通用入口，内联那条是「本来就要判定」时省一次往返的优化。
 *        存在两个入口是因为判定与代开本是两件事——本地快照命中、决策缓存命中
 *        这些路径已经有结论了，只是打不开，不该为了拿凭据再走一遍完整判定。
 *        Linux 将来的两段式代开（center 开 → cli supervisor 经 ADDFD 注入）也
 *        落在本命令上，那条路径上根本没有「顺便判定」这回事。
 *        **仍然要判定**：本命令不是绕过规则的后门。center 照常按会话规则裁定
 *        path+op（走与 decide_file 逐字相同的判定路径，含敏感检测），非 allow
 *        一律不开（响应回 action，调用方据此走拒绝路径）。
 *        由此也说明本命令**并不比内联那条省服务端开销**——省的是调用方的一次
 *        往返与请求拼装，不是 center 的判定工作。因此：正在做判定的路径请用
 *        内联（needFileToken），本命令留给「判定已在别处发生」的路径。
 *        op 只接受 read/write：delete/rename 属代做，见 DecideFileRequest。
 *        **域归属留档**：本命令与 DelegateFileOperation 都放在 rules 域，理由是
 *        二者**自身零状态**，唯一依赖的状态是 RulesState，跟着它走就不引入新的
 *        锁序（center 的域是状态所有权 + 锁序单位，不是功能分类；轻重分流另由
 *        is_light_command 白名单决定，与域正交，新命令默认归重走 worker）。
 *        但本命令与代做有个本质区别：代做一次性做完就结束，代开会在 guest 进程里
 *        留下一个**跨请求存活的内核对象**。将来若要管这个对象（句柄孤儿账本、
 *        会话结束回收），就会产生生命周期绑 session 而非绑规则的 per-session 状态，
 *        塞进 RulesState 即语义污染——**补记账之日即重评域归属之时**。
 */
export interface IssueFileTokenRequest {
    path: string;
    op: FileOp;
    fileTokenRecipientPid: number;
    openIntent?: FileOpenIntent;
}
/**
 * IssueFileToken 响应 data — 代开结果。
 *        action 为本次规则裁决，**恒有值**：调用方据此区分「规则不许」与「规则
 *        许了但开不成」。fileToken 缺省即代开未发生，两种成因都不改变 action：
 *        规则非 allow（不该开），或打开/复制失败（该开但没开成）。
 *        modifier 必带：本命令**照常重判**，重判可能得出调用方手上那份结论没有
 *        的副作用义务（典型是 BACKUP——期间 enable_modify_backup 被打开）。丢掉
 *        它等于让调用方凭一份过期结论跳过写前备份。
 *        契约的其余部分（凭据的不透明边界与三端实体差异、所有权移交、一次性
 *        资源、modifier 义务不豁免、孤儿窗口、平台支持度）与
 *        DecideFileResponse.file_token 逐条相同，不重复。
 *        不带 decisionRecord：审计记录已在重判时按 decide_file 的口径落过一次，
 *        本响应再带一份只会让宿主重复计账。
 */
export interface IssueFileTokenResponse {
    action: RuleAction;
    modifier: number;
    fileToken?: string;
    fileTokenOutcome?: FileOpenOutcome;
    fileTokenError?: FileTokenError;
}
/**
 * DelegateFileOperation 请求 data — 请 center **代替**沙盒进程执行整个文件操作。
 *        这是与「代开」并列的另一条补救路子，分界见 DecideFileRequest：代开
 *        签发凭据让沙盒自己做，代做则 center 从头做到尾、不返回凭据。
 *        **溯源**：对应 guest-ipc 统一设计稿 §4.1 的 HostFileOperation
 *        （该稿把代做定为 Win/Mac 共用的一等能力）。
 *        本命令与之有两处有意偏离：
 *          - **操作集**只取 delete/rename，未收该稿的 mkdir/copy/chmod/link/touch。
 *            那套是 shell 命令粒度（源自 macOS toybox 代办 rm/cp/mv/chmod），而
 *            本协议的 FileOp 是判定维度粒度——决策 #23 定了「协议不再感知平台 op
 *            细节」，copy 由各平台高层拆成 write+delete，不设独立态。现阶段
 *            delete/rename 在判定枚举里本就是独立值，复用 FileOp 既够用又一致。
 *            **但要覆盖 mkdir/copy/chmod/touch 时必须另立执行操作枚举**：它们在
 *            判定层全被归并成 write，归并后的 write 不足以告诉 center 该做什么。
 *          - **删除模式不由调用方指定**。该稿的 deleteMode(trash|unlink) 是调用方
 *            参数，而调用方在 guest 侧属不可信：报 unlink 而规则要 trash，就绕过了
 *            可恢复性这条策略。本命令改由 center 按判定所得的 RECYCLEBIN 位分流
 *            （详见下方 modifier 一节），也避免了与既有 FileModifier 形成第二真相源。
 *        命名未沿用 HostFileOperation：master 全仓不使用 Guest/Host 术语，且五域
 *        53 条命令的动作段是动词开头（唯一名词例外是 approval）。
 *        适用于靠一个句柄办不成的复合操作：
 *          - **删除进回收站**：要 shell 语义（Windows 的 SHFileOperation /
 *            macOS 的 trashItemAtURL / Linux 的 XDG trash 规范），不是「打开后
 *            删掉」能等价的；
 *          - **rename/移动**：要目标目录的写权限与原子性，源句柄给了也没用。
 *        **本命令不做写前备份**，这不是遗漏。BACKUP 与 RECYCLEBIN 虽同为
 *        modifier，性质却不同：
 *          - **RECYCLEBIN 是执行方式**——同一个 delete，进回收站还是永久删除。
 *            它必须由执行者消费，故 center 按自己判定所得的位分流。请求里因此
 *            **不带**「要不要进回收站」这类参数：那是判定的产物，不是调用方的
 *            选择，调用方谎报也无从获益。
 *          - **BACKUP 是前置义务**——「改之前先留一份」。调用方走 backup 域的
 *            modify_backup 履行，而那条路**在隔离下本来就通**：它只是一次 IPC，
 *            复制全在 center 内完成，调用方不需要任何写权限。既然没坏，就不该
 *            挪进本命令——那只会和调用方已做的备份重复一次。
 *        故 response.modifier 是**回报**而非要求：调用方据此对账审计，不必再做。
 *        **仍然要判定**：本命令不是绕过规则的后门。走与 decide_file 逐字相同的
 *        判定路径，非 allow 一律不执行。
 *        op 只接受 delete/rename：read/write 属代开，见 DecideFileRequest。
 *        path 形态与 decide_file 一致（Windows 为 NT 设备路径），**不同于**
 *        backup 域的 modify_backup（那里历史上用 Win32）——判定需要 NT，执行时
 *        由 center 自己转 Win32，调用方不必关心两种形态。
 *        **删除语义两位（ignore_readonly / posix_semantics）与「谁来裁决」**：
 *        规则许了删除，不等于这次删除原生就办得成——只读位、目录非空、被别的
 *        句柄按不可删共享打开着，原生都会失败。这一关必须保住：center 的权限比
 *        沙盒大，不问就等于拿 center 的权限把沙盒原生办不成的删除办成了
 *        （BUG #111555 就是这么来的）。
 *        裁决**由 center 做**，理由是它才是执行者：隔离态下沙盒进程的令牌被
 *        刻意剥了权，拿它去问「原生删除会不会成」问的不是同一件事——实测
 *        受限令牌在代开凭据上试设删除标记恒得 ACCESS_DENIED，与对象本身能不能
 *        删无关。而 center 裁决所需的那次 open **正是它执行所需的那次**，一次
 *        打开先试设删除标记拿裁决、再用同一句柄提交，不多开任何句柄，且裁决与
 *        执行之间没有跨进程窗口。
 *        本组两位是为了让 center 复现的那次调用与调用方**同构**：调用方带
 *        IGNORE_READONLY 删只读文件时原生是成功的，不带这一位去问就会误判成
 *        「只读不让删」。缺省全 false = 最保守的一档(等价旧式 disposition)。
 *        仅 op=delete 有意义,op=rename 忽略。
 */
export interface DelegateFileOperationRequest {
    path: string;
    op: FileOp;
    dstPath?: string;
    replaceIfExists?: boolean;
    ignoreReadonly?: boolean;
    posixSemantics?: boolean;
    linkSource?: string;
    deadlineTickMs?: number;
    renameFlags?: number;
    sourceHandle?: string;
    processChain?: string[];
}
/**
 * DelegateFileOperation 响应 data — 代做结果。
 *        action 恒有值：调用方据此区分「规则不许」与「规则许了但没做成」。
 *        outcome 有值即**已执行**——调用方必须短路，绝不能再调一次原生 API。
 *        modifier 是判定所得的**回报**，供调用方对账审计。其中 RECYCLEBIN 已由
 *        center 在执行时消费（决定进回收站还是永久删除），BACKUP 则仍由调用方
 *        经 modify_backup 自行履行，本命令不代劳（理由见请求侧注释）。
 *        error 仅在 action=allow 但 outcome 缺省时有值，说明为何没做成。
 *        **native_status：原生本来就会失败**。它与 error 的区别不是详略，而是
 *        调用方要做的事完全不同：error 是「代做这条路自己没走通」，调用方按
 *        失败处理；native_status 是「这次操作原生也办不成」，调用方必须把这个
 *        状态**原样**回传给它的调用方，行为才与无沙盒一致——一次删不动的删除
 *        要如实报「删不动」，而且要报对原因（目录非空 / 只读不让删 / 被占用
 *        是三种不同的错，调用方的上层据此分流）。故本字段刻意不折成语义枚举：
 *        折一次就要在 center 侧枚举理由，而理由该由内核给（同 tsbx 侧
 *        file_recycle.cpp 的论证）。对协议不透明,Windows 为 NTSTATUS。
 *        与 outcome 互斥：原生办不成就不会去执行,故 outcome 必缺省。
 */
export interface DelegateFileOperationResponse {
    action: RuleAction;
    modifier: number;
    outcome?: FileOpOutcome;
    error?: string;
    nativeStatus?: number;
    nativeInformation?: number;
}
/**
 * DecideNetwork 请求 data — 网络访问决策（对齐 decision_ipc.cpp:237）。
 *        host 为域名/IP（纯 host，不含 port）。CR3：port 独立透传，参与裁决——
 *        endpoint 带 port 的规则要求请求端口一致（matcher endpoint_matches）；
 *        endpoint 不带 port 则匹配任意端口。
 *        scheme 可选：LocalProxy 传 "http"/"https"；缺省（tsbx TCP connect）
 *        不套 httpIntercept。仅 scheme 大小写不敏感等于 "http" 时叠明文拦截。
 */
export interface DecideNetworkRequest {
    host: string;
    port?: number;
    scheme?: string;
}
/**
 * DecideNetwork 响应 data — action 裁决 + 决策记录（全态必返）+ 规则版本号。
 *        extra_info（字段号 2）已移除，审计素材由 decisionRecord 结构化承载。
 *        revision（字段号 4）：响应对应的规则库版本（rule_store revision），供 cli 侧
 *        决策缓存失效对账——同 revision 的结果可缓存复用，revision 变化即失效。
 *        老 cli 不解析此字段（新增字段向后兼容）。
 */
export interface DecideNetworkResponse {
    action: RuleAction;
    decisionRecord: DecisionRecord;
    revision?: number;
}
/**
 * DecideCommand 请求 data — 子进程创建+注入决策（对齐 decision_ipc.cpp:279）。
 *        command 为目标进程镜像 NT 路径(forbidden_program basename 匹配);
 *        argv 为已解析的完整参数向量(cmd_rules 匹配用,argv[0]=命令名);
 *        params 为原始命令行字符串(white_process commandline 正则匹配 + 审计日志用)。
 *        三字段各司其职,无冗余。
 */
export interface DecideCommandRequest {
    command: string;
    argv?: string[];
    params?: string;
}
/**
 * DecideCommand 响应 data — 两维度。
 *        action=创建裁决（allow|deny|ask→deny fail-closed）；injectAction=注入决策。
 *        extra_info（字段号 3）已移除，审计素材由 decisionRecord 结构化承载。
 */
export interface DecideCommandResponse {
    action: RuleAction;
    injectAction: string;
    decisionRecord: DecisionRecord;
}
/**
 * FetchProfile 请求 data — sandbox-cli 启动 sandbox-exec 前拉取完整平台配置。
 *        client_revision 为客户端当前持有的规则版本（对账用，0=首次拉取）。
 *        platform 为目标平台（macos/linux/windows），center 据此生成对应配置。
 *        workdir 为本次执行的工作目录（macOS 基线 profile 含 cwd 授权子句;
 *        其余平台不消费）。
 *        sbpl_data_object_observed = macOS 侧沙箱执行失败时实测的 data object
 *        字节数（sandbox-exec 报 `data object length N exceeds maximum (65535)`）。
 *        非空时 center 对本次编译按实测值收紧预算重新降载（issue #219001 的
 *        CLI 侧最终兜底闭环）。
 */
export interface FetchProfileRequest {
    clientRevision?: number;
    platform: string;
    sessionId?: string;
    workdir?: string;
    sbplDataObjectObserved?: number;
    cliTempDir?: string;
}
/**
 * 平台执行参数快照 — FetchProfile 响应附带,供 cli 装配 ExecuteParams
 *        (mac 后置回放 rule_fallback 需要 deniedReadPaths;linux bwrap apply_rules
 *        需要三列表;win 不消费)。字段由 center 从三维终态快照聚合:granted =
 *        read+write+delete 全 allow;denied_read = read=deny;read_only =
 *        read=allow 且 write/delete=deny;
 *        deny_all_network = 存在 `*` deny 兜底 **或** 网络严格模式在场
 *        (严格模式蕴含之,见 network_strict_mode);
 *        has_network_rules = 存在任意网络规则(含具体端点)。**仅规则推导的
 *        denyAll 蕴含本字段**——「只开严格模式、无任何网络规则」时
 *        deny_all_network=true 而 has_network_rules=false 是正常组合,勿据后者
 *        反推前者(严格模式不产生规则条目,不参与 linux --unshare-net 选型)。
 *        has_file_rules = 存在任意文件终态(含三桶装不下的组合:仅写 deny、
 *        拆条部分 deny 维、中段通配——三桶非空会漏判,linux 据此拉起 openat
 *        USER_NOTIF,漏判即文件拦截整组失效)。
 *        network_enforcement_active = 网络强制面在场(规则+进程级叠层并集:
 *        has_network_rules(仅规则推导的 deny_all) || deny_all_network(含严格模式)
 *        || 威胁库已加载 || httpIntercept 规则非空)。cli(mac/win)据此决定是否
 *        注入 LocalProxy——「无规则但配了威胁库/httpIntercept」的会话跳过代理
 *        会让进程级保护整体失效。**严格模式必须在场**(否则 SBPL 断网 + 无代理
 *        = 命令全瘫)。判定权威在 center,cli 只消费不推断。
 *        network_strict_mode = 网络安全严格模式独立开关(genie/genie#122764)。
 *        与 deny_all_network 的关系:**仅 macOS** 平台下严格模式蕴含 denyAll
 *        ——开启时即使无 `*` deny 兜底,mac 的 deny_all_network 也为 true
 *        (center 已合成,cli 直接消费勿二次推导);**非 mac 平台不并入**(执行面
 *        未接入,避免「配了本平台不支持的开关却在执行面产生副作用」)。
 *        本字段取值是**原始配置位**(非 mac 亦如实回显,供打「配了但本平台不
 *        消费」的 warn),消费者勿据它推断执行面已生效。另用于审计归因:严格
 *        模式下 system 层拦下的网络请求标 reason=network_strict,与规则拦截区分。
 */
export interface ProfileExecParams {
    grantedPaths?: string[];
    deniedReadPaths?: string[];
    readOnlyPaths?: string[];
    machRules?: MachRuleItem[];
    forbiddenPrograms?: string[];
    denyAllNetwork: boolean;
    hasNetworkRules?: boolean;
    modifyBackupEnabled?: boolean;
    hasFileRules?: boolean;
    networkEnforcementActive?: boolean;
    networkStrictMode?: boolean;
    denyListenPorts?: boolean;
    askPaths?: string[];
    readTightenPaths?: string[];
    /**
     * 网络 token(设计文档 §4.9.1):该 token 桶 network_rules 非空。cli 据此给带
     * token exec 注入 per-token 监听端口(代理面),token 网络规则只放宽
     * decide_network 判定、不翻静态强制信号(平面拆分,§4.9.2 ⛔ 回归)。老 center
     * 不发该字段 → cli 视为 false(回落 session 端口,token 网络放宽不生效,偏严)。
     * 编号避开 master 已占的 read_tighten_paths=13，取 14。
     */
    tokenNetworkActive?: boolean;
    /**
     * 判定层在场时的物理只读面：仅 read=allow|write=deny 的 pattern。
     * 与 readOnlyPaths 的差别只在 write=ask —— 那一类必须留给判定层动态审批
     * ("问一次再给")，父目录一旦 ro-bind，批准后 openat CONTINUE 仍撞 EROFS
     * (与 ask 不能遮蔽是同一个批准模型)。判定层缺席时仍用 readOnlyPaths(那
     * 一档挂载层是唯一执行面，ask 必须降级成物理只读)。
     * 老 center 不发该字段 → cli **不做物理只读**(不是回落 readOnlyPaths：
     * 那个桶混着 write=ask，回落会让批准后的写重新撞 EROFS)。原版全可见档
     * 本来就不挂 readOnly，保持原行为才是安全基线。
     */
    readOnlyStrictPaths?: string[];
    /**
     * token 桶在场信号（#162691 修复）：该 token_id 的桶存在、归属本 session 且未过期。
     *
     * 与 `token_network_active` 的区别是**语义维度不同**，不能互相推导：
     * - 本字段 = 「token 桶是否存在」（任何类别的规则都算，含纯文件/命令 token）；
     * - `token_network_active` = 「该桶里有没有网络规则」。
     * 纯文件 token（allow_once 的主场景）恒满足前者而不满足后者，用后者做
     * 「token 是否生效」判据会把宿主批准的执行全部拒在启动前。
     *
     * cli 消费点：`prepare_execute` 的 `require_token_execution` 门禁。
     * Some(true) 放行，Some(false) 拒绝。字段缺省（老 center）不把「未发」当成
     * 「桶不在场」：回落 `token_network_active==true`，保住升级 cli、center 未
     * 升级时原本能跑的网络 token。纯文件/命令 token 老 center 无法表达，仍拒绝。
     * 字段号 17（不是 16）：16 已被上方 `deny_listen_ports` 占用（严格模式同期引入，
     * 两个分支各自取号后合并撞车）。wire 是 NDJSON、字段号仅作文档用途，修正编号
     * 不改变任何线上格式。
     */
    tokenActive?: boolean;
    macosInjection?: boolean;
}
/**
 * FetchProfile 响应 data — 平台配置 + 最新 revision。
 *        若 client_revision == server_revision，profile 为空串（客户端无需更新，
 *        但 execParams 仍返回——revision 对账跳过 profile 重建,ExecuteParams 每次装配）。
 *        profile 为平台终态配置（macOS={"sbpl":[SBPL 子句...],"vfs":{...}} / Linux=bwrap+cache
 *        JSON / Windows=tsbx 壳 JSON,均由 center 编译,cli 原样注入零加工）。
 *        文件虚拟化的 vfs 块在 macOS 与 Windows 上都随 profile 下发(同一 schema,仅会话用 box 时在场);
 *        macOS 上 cli 把它写成 <会话>/tsbx-macos/vfs/<run_id>.bin 只读规则文件(头格式同 Windows 规则映射),
 *        路径经 launcher --vfs-file 与 TSBX_MACOS_VFS_FILE 交给 agent;在场但注入后端未开启时 cli 必须拒绝启动。
 */
export interface FetchProfileResponse {
    serverRevision: number;
    profile: string;
    upToDate: boolean;
    execParams: ProfileExecParams;
}
/**
 * SetRulesConfig 请求 data — 运行时写入规则开关。
 *        消息名带 Rules 前缀:proto 拆分合并后与 cipher 域的 SetConfigRequest 同
 *        crate 共存会重名(cipher 是检测开关,本处是规则域开关,语义不同);消息名
 *        不进 wire(JSON 只认字段名),改名零运行时影响。
 *        字段缺省（None）表示不改该开关。影响 file_modifier 计算 + 自产物登记。
 *        network_strict_mode = 网络安全严格模式(genie/genie#122764):开启后 macOS
 *        SBPL 追加系统级兜底,拦死外网直连(仅放行本 exec 注入的代理端口与
 *        Unix socket),并禁止沙箱内进程监听 TCP/UDP 端口;让不读 HTTP_PROXY 的
 *        进程无法绕过 LocalProxy 的黑白名单。**蕴含 denyAll**——独立开关,不要求
 *        用户再配 `*` deny 规则。仅 macOS 消费。
 *        **作用域 = 两级模型**(默认值 + 会话覆盖),由**信封 session_id** 决定写哪一层
 *        (与本域其余命令一致:规则 CRUD/GetRules 都从信封取 session):
 *          - 信封 session_id 缺省/空 → 写**进程默认**(老客户端行为),对未设覆盖的
 *            所有 session 的新发起命令生效,UI 须提示「对所有会话生效」;
 *          - 信封 session_id 非空 → 只写**该 session 的覆盖表**,其他 session 不受影响。
 *        **差异存储**:写入值等于当前进程默认时**不落覆盖键**(已有的删掉)——
 *        「写成了默认值」等价于「跟随默认」。因此覆盖表里的值恒不等于进程默认。
 *        后果(宿主须知):默认 false 时给某会话写 false **不产生覆盖**,之后默认
 *        改成 true,该会话会跟着打开。要把会话钉在某个值上,必须写**与默认相反**
 *        的值。这样设计是为了避免宿主把 GetRules 回显原样写回后,把会话永久钉死
 *        在旧值(管理员关全局时这些会话静默停留在严格模式)。
 *        两级均**纯内存、不持久化**(重启回 false),由上层每轮 turn-start / OpenSession
 *        重新下发。会话覆盖随 sandbox.session.close 回收,不做跨启保留。
 *        已运行进程一律不受影响(SBPL profile 在 spawn 时固化):仅对**新发起命令**生效。
 *        **兼容**:老客户端（不带信封 session）→ 恒写进程默认(与旧行为一致)。
 *        带信封 session 的调用即会话写，须先经 sandbox.center.get_capabilities 的
 *        "sandbox.rules.network-strict-per-session" feature 位确认。
 *        macos_injection = macOS 注入后端总开关;作用域同 network_strict_mode 的两级模型
 *        (信封无 session 写进程默认,有 session 只写该 session 的差异覆盖,写成默认值
 *        即清覆盖;GetRules / fetch_profile 取该 session 生效值;覆盖随 close_session 回收;
 *        纯内存、不持久化)。仅影响新发起命令。
 *        advanced_interception = 高级拦截(genie/genie#116558,Windows 原生隔离
 *        闩):host 设置页持有(settings.sandbox.advancedInterceptionEnabled),
 *        不持久化——center 重启回 false,host 每轮 turn-start 重新下发。置位后
 *        fetch_profile 的 Windows 壳 JSON 携带 windows_isolation。主机支持
 *        PSEC 1.0 与 fs_deny 时选 PSEC，否则使用受限令牌；当前实际启用的后端
 *        经 SetRulesConfigResponse / GetRulesResponse 的 windowsIsolationBackend
 *        只读回显；仅用于**新建**沙箱进程；已运行进程的原生环境与 rules 基线已固化，
 *        不受影响。仅 Windows 有执行面,非 win 平台 host 下发侧直接跳过(不进 IPC)。
 *        与 network_strict 同为进程级全局开关,值真变才 touch revision。
 *        vfs = 【弃用,保留作旧入口】文件虚拟化(Windows):进程级全局配置(VfsConfig),center 持久化
 *        到 <app_home>/security/<uid>/rules/rules_config.json,重启后读回(宿主不必
 *        每轮重发,重发同值幂等不写盘)。写盘失败回 success=false 且内存不变。
 *        enabled=true 时 fetch_profile 的 win 壳 JSON 携带 vfs 块:副本层根
 *        <app_home>/workspace/sessions/<sid>/vfs,落点由 default_mode + scopes 决定
 *        (center 不假设工作区;scope.path 支持与 file_rules 相同的占位符,如
 *        {SESSION_WORKSPACE},center 只展开与校验后原样下发 tsbx)。配置无效(mode 非法、
 *        展开后残留占位符、会话 ID 不可作路径段)回 VFS_UNAVAILABLE 拒绝启动。
 *        只对**新建**沙箱进程生效,已运行进程不变。仅 Windows 有执行面,
 *        非 win 平台照常持久化与回显,但产物不含该块。GetRules 回显当前值。
 */
export interface SetRulesConfigRequest {
    modifyBackupEnabled?: boolean;
    autoGrantEnabled?: boolean;
    networkStrictMode?: boolean;
    advancedInterception?: boolean;
    vfs?: VfsConfig;
    psecEnabled?: boolean;
    restrictedTokenEnabled?: boolean;
    macosInjection?: boolean;
    whiteProcess?: WhiteProcessRuleItem[];
    recyclebinEnabled?: boolean;
}
/**
 * SetRulesConfig 响应 data — 写入回执与生效态回显。
 *        ok 恒 true；scope 为本次作用域（不带信封 session 为 "global"，否则 "session"）；
 *        effective_network_strict_mode 为该作用域写后网络严格模式生效值；
 *        windows_isolation_backend 为 Windows 原生隔离当前实际启用的后端
 *        （仅 Windows 填充，非 Windows 或主机能力探测失败时缺省；只影响后续新建进程）。
 */
export interface SetRulesConfigResponse {
    ok: boolean;
    scope: 'global' | 'session';
    effectiveNetworkStrictMode: boolean;
    windowsIsolationBackend?: WindowsIsolationBackend;
}
/**
 * SetSessionWorkspace 请求 data — 注入该 session 的 {SESSION_WORKSPACE}
 *        展开值。幂等:同值重复注入无副作用。写入后 bump revision + 清 view 缓存
 *        (workspace 是展开输入,变化即裁决变化;revision 对账驱动 fetch_profile
 *        重新拉取)。调用方:sandbox-cli OpenSession 投影完成后上报(它知道
 *        working_dir)。未上报的 session 上 {SESSION_WORKSPACE} 规则保留原文
 *        (fail-safe 不误匹配)。
 *        入口校验与规范化（兼容模式）：trim 后非空、须为绝对路径（POSIX `/` 或
 *        Windows 盘符/UNC，相对路径将被拒绝）、禁 `..` 路径分量、禁 `{`/`}` 与
 *        控制字符，并自动折叠重复分隔符与非根尾分隔符（规范化结果落库并回显）。
 */
export interface SetSessionWorkspaceRequest {
    workspace: string;
}
/** SetSessionWorkspace 响应 data — 注入回执(sessionId 经信封透传,不进 data)。 */
export interface SetSessionWorkspaceResponse {
    workspace: string;
}
/**
 * RecordCreatedFile 请求 data — 向会话级新建对象表登记新建文件或目录（纯内存，
 *        不依赖写前备份开关）。供宿主直写工具在确认新建成功后登记，
 *        使跨 Turn 删除可免进回收站且不计入批量删除阈值。
 */
export interface RecordCreatedFileRequest {
    path: string;
}
/** RecordCreatedFile 响应 data — 登记回执。 */
export interface RecordCreatedFileResponse {
    recorded: boolean;
}
/** 删除预检已观察到的叶对象；identity 是 dev:ino:birthtimeNs，不能只凭路径扣减。 */
export interface CreatedDeleteCandidate {
    path: string;
    identity: string;
}
/** 仅供宿主控制面调用；不枚举目录，最多核验 256 个候选。 */
export interface CountCreatedDeleteRequest {
    candidates: CreatedDeleteCandidate[];
}
/** 当前会话中身份匹配且 delete=allow 的候选数量；未知对象不扣减。 */
export interface CountCreatedDeleteResponse {
    exemptCount: number;
}
/**
 * 单条排除规则。path 语法与 DecideFile 文件规则**同一套匹配内核**
 *        （`rules::matcher`）：含 `*` / `?` 为通配——`**` 跨层级任意段
 *        （`**∕rust_build/**`）、`*` 单层（`**∕*.log` 只命中日志文件）、
 *        `?` 单字符。**末段是纯字面**的条目按「该路径及其全部后代」解释
 *        （编译期补 `/**`，如 `**∕dist`）；末段含 `*` / `?` 的**不补**——
 *        `*` 保持单层、`**∕*.log` 不会把名为 `foo.log` 的目录整棵吞掉。
 *        普通路径（无通配元字符）= 该路径及其全部后代（前缀匹配）。`[` 按字面处理。
 *        分隔符归一、Windows 折大小写（Unicode 全量折叠）。
 *        `~/` **不展开**——调用方应传已展开的绝对路径（`~` 形态匹配不到任何
 *        绝对路径，等价无效条目，安全无害）。
 */
export interface ExclusionRuleItem {
    path: string;
    scope?: number;
    comment?: string;
}
/**
 * SetExclusionRules 请求 data — 全量替换本 session 的排除规则（幂等）。
 *        **空数组 = 清空**（与 SetFileRules 同构）。任一条非法（path 空/scope=0/
 *        超上限）整单拒绝：全量替换语义下不存在「部分成功」的可表达状态。
 *        重复 path 按 scope 取并集合并。
 */
export interface SetExclusionRulesRequest {
    rules: ExclusionRuleItem[];
}
/**
 * SetExclusionRules 响应 data — 回显归一化后的生效条目（路径已归一、
 *        已去重合并），便于上层确认与 UI 回显。
 */
export interface SetExclusionRulesResponse {
    rules: ExclusionRuleItem[];
    appliedCount: number;
}
/** GetExclusionRules 请求 data — 无字段，session 取自信封 session_id。 */
export interface GetExclusionRulesRequest {
}
/** GetExclusionRules 响应 data — 当前生效的排除规则。 */
export interface GetExclusionRulesResponse {
    rules: ExclusionRuleItem[];
    source?: string;
}
/**
 * EnableModifyBackup 请求 data — 开关 Session 的 ModifyBackup 功能。
 *        enabled=true 时 fileBackupMaxSizeMB 必填(GC 总容量),modifyBackupThresholdMB
 *        缺省 100(单文件备份阈值)。
 */
export interface EnableModifyBackupRequest {
    enabled: boolean;
    fileBackupMaxSizeMB?: number;
    modifyBackupThresholdMB?: number;
}
/** EnableModifyBackup 响应 data — 开关切换结果。 */
export interface EnableModifyBackupResponse {
    enabled: boolean;
    previousEnabled: boolean;
}
/** ModifyBackup 请求 data — 写前备份单文件到 Session 专属 modify_backup 目录。 */
export interface ModifyBackupRequest {
    targetPath: string;
    reason: BackupReason;
    requireRegularFile?: boolean;
    processChain?: string[];
}
/**
 * ModifyBackup 响应 data — flat_name 为空串表示跳过备份(超阈值等)。
 *       skipped=true(P6)表示排除名单命中——成功语义而非错误,调用方
 *       放行写入但不做快照;与超阈值跳过同构(都是"不值得备份")。
 *       restorable 与 skipped 正交:skipped 表示「本次请求短路跳过、未新落盘
 *       快照」(含同周期 seen 去重命中、排除、黑名单、超阈值、溢出);
 *       restorable 表示「该路径在当前 commit 周期内是否具备可还原条目」
 *       (真实内容快照或有效 Add 登记)。缺省(None)兼容旧版 center——调用方
 *       按 skipped/flat_name 旧口径兜底。
 */
export interface ModifyBackupResponse {
    flatName: string;
    skipped?: boolean;
    restorable?: boolean;
}
/**
 * DiscardModifyBackup 请求 data — 撤销当前未提交 commit 周期内某路径的备份记录
 *       (含 Add 登记):从周期 seen/manifest 移除并删除已落盘快照,扣减周期记账。
 *       只作用于未提交周期,已提交 commit 不可撤销;targetPath 与 ModifyBackup 同坐标系。
 *       供 Linux RENAME_EXCHANGE 一侧不可还原时撤销另一侧可还原条目(两侧都不留
 *       会被还原写回的快照)。
 */
export interface DiscardModifyBackupRequest {
    targetPath: string;
}
/**
 * DiscardModifyBackup 响应 data — discarded=true 表示周期内确有该路径记录
 *       并已撤销;无记录/不在当前周期时 false(幂等成功)。
 */
export interface DiscardModifyBackupResponse {
    discarded: boolean;
}
/**
 * ModifyBackupBatch 请求单项 — 与 ModifyBackupRequest 逐字同构，另带
 *        可选 clientHint（保留字段，**首版整段忽略**）。
 *        **调用方不得依赖它跳过任何探测或判定**：当前 center 不做 hint 快路径，
 *        canonicalize / 存在性探测 / P6 排除 / 边界判定**一律照走**——即传
 *        "create" 与不传的行为完全一致（见
 *        `modify_backup_batch_client_hint_is_ignored`）。未来若实现快路径会
 *        另行修订本注释；在那之前，hint 只作为提示原样携带，不改变语义。
 */
export interface ModifyBackupBatchItemReq {
    targetPath: string;
    reason: BackupReason;
    clientHint?: string;
    processChain?: string[];
}
/**
 * ModifyBackupBatch 请求 data — 批量写前备份，一次 IPC 承载 N 条单条
 *        请求。per-item 独立，单项失败不影响其它项。上限 128 项/帧。
 */
export interface ModifyBackupBatchRequest {
    items: ModifyBackupBatchItemReq[];
}
/**
 * ModifyBackupBatch 响应 data — 与请求 items 等长、按序对齐。
 *        成功项 result 与单条 ModifyBackupResponse 逐字同构（flatName/skipped
 *        原样）；失败项 result 键不出现且带 error。
 */
export interface ModifyBackupBatchResponse {
    items: ModifyBackupBatchItem[];
}
/** ModifyBackupBatch 响应单项：成功 = 完整单条响应，失败 = error（互斥）。 */
export interface ModifyBackupBatchItem {
    result?: ModifyBackupResponse;
    error?: string;
}
/**
 * CommitModifyBackup 请求 data — 提交当前备份周期(rename .commit 补 msg,
 *        快照文件名同时 rename 加 commit_label 前缀)。
 */
export interface CommitModifyBackupRequest {
    commitMsg: string;
}
/** CommitModifyBackup 响应 data — 统计字段来自内存 CapacityState；不存在时不填。 */
export interface CommitModifyBackupResponse {
    commitSeq: number;
    commitLabel: string;
    totalModifyBackupSizeMb?: number;
    modifyBackupSessionCount?: number;
}
/**
 * QueryModifyBackupCommits 请求 data — commit 分页查询(方案 v4 §2.1)。
 *       session 取自信封 session_id。带 pageSize/fromIndex 任一 = 摘要
 *       分页; 都不带 = 兼容全量(响应带全部明细, 老客户端零适配)。
 */
export interface QueryModifyBackupCommitsRequest {
    pageSize?: number;
    fromIndex?: number;
}
/**
 * 单个备份文件条目(查询响应内嵌)。available=GC 淘汰感知(快照文件
 *        是否仍在)——数据源为 MetaStore 驻留明细, available 在组页时按
 *        页内条目动态判定(驻留条目在快照被 GC 后 available=false, 不消失)。
 */
export interface ModifyBackupFileEntry {
    flatName: string;
    realPath: string;
    reason: BackupReason;
    available: boolean;
    skipped: boolean;
}
/**
 * 单个 commit 的 manifest 物理记录账目。overflow 始终明确；
 *       total/recorded 仅在 accounting/footer 或有限完整扫描能精确提供时出现。
 */
export interface ModifyBackupRecordAccounting {
    overflow: boolean;
    total?: number;
    recorded?: number;
    corrupted?: boolean;
}
/** 单个 commit 周期条目。is_pending=true 为未提交的当前周期(msg 空)。 */
export interface ModifyBackupCommitEntry {
    commitSeq: number;
    commitLabel: string;
    commitMsg: string;
    isPending: boolean;
    files: ModifyBackupFileEntry[];
    recordAccounting?: ModifyBackupRecordAccounting;
}
/**
 * 明细分页响应中按请求 commitSeq 返回的记录账目；即使该 commit
 *       本页没有文件，也能向调用方报告 overflow。
 */
export interface ModifyBackupCommitRecordAccounting {
    commitSeq: number;
    accounting: ModifyBackupRecordAccounting;
}
/**
 * QueryModifyBackupCommits 响应 data — commit 摘要分页(方案 v4 §2.1)。
 *       **双形态(2026-10-15 无损合入)**: 请求带 pageSize/fromIndex = 摘要
 *       分页(commits 恒摘要语义: files 恒空, 明细按需走
 *       QUERY_MODIFY_BACKUP_COMMIT_FILES; total = 已提交 commit 总数,
 *       nextFromIndex 缺省 = 没有下一页); 请求缺分页参数 = 兼容全量
 *       (响应带全部明细 files + available 动态判定, 与 v3 语义一致,
 *       老客户端零适配——业务可渐进迁移)。
 */
export interface QueryModifyBackupCommitsResponse {
    commits: ModifyBackupCommitEntry[];
    enabled: boolean;
    total: number;
    nextFromIndex?: number;
}
/**
 * QueryModifyBackupCommitFiles 请求 data(命令 6, 方案 v4 §2.1) —
 *       按需取所选 commitSeqs 的明细, 文件变更条目级分页(跨 commit 混合
 *       切片: 按文件名枚举序填满一页, 不在 commit 边界对齐)。
 */
export interface QueryModifyBackupCommitFilesRequest {
    commitSeqs: number[];
    pageSize?: number;
    /** IPC 单帧 16MB 上限留 10x 余量, 可调小不可盲调大) */
    fromIndex?: number;
}
/**
 * QueryModifyBackupCommitFiles 响应 data — 所请求 seqs 的明细切片。
 *       total = 所请求 commitSeqs 的明细总条数; notFoundSeqs = 磁盘上已不
 *       存在的请求 seq(GC 已淘汰, 显式告知而非报错——客户端据此精准归因
 *       COMMIT_GC); pending seq(seq == 当前周期号)走 seen 内存表投影。
 */
export interface QueryModifyBackupCommitFilesResponse {
    commits: ModifyBackupCommitEntry[];
    total: number;
    nextFromIndex?: number;
    notFoundSeqs: number[];
    recordAccountings: ModifyBackupCommitRecordAccounting[];
}
/** RestoreModifyBackup 请求 data — 两阶段恢复(staging→apply)。 */
export interface RestoreModifyBackupRequest {
    commitSeqs: number[];
    strictMode?: boolean;
    paths?: string[];
}
/** RestoreModifyBackup 单文件恢复结果。 */
export interface RestoreModifyBackupFileResult {
    path: string;
    status: RestoreFileStatus;
    error?: string;
    commitSeq: number;
}
/**
 * RestoreModifyBackup 响应 data — 命令级 success + 逐文件结果 +
 *        pre_restore_commit_seq(恢复前最大 commit_seq,恢复后可对齐)。
 */
export interface RestoreModifyBackupResponse {
    success: boolean;
    error?: string;
    commitSeqs: number[];
    files: RestoreModifyBackupFileResult[];
    preRestoreCommitSeq?: number;
    corruptedCommitSeqs?: number[];
    preRestoreFailedPaths?: string[];
}
/**
 * PutData 请求 data — 写一条数据。business 为空 → 存入公共文件
 *        _common.json.enc;非空 → 存入该 business 哈希映射的独立加密文件
 *        (任意形态统一哈希,不拒请求)。同 (business, key) 覆盖,updatedAt
 *        刷新。expireAt 可选:不传/传 0 = 永不过期;传 Unix 秒 = 过期后读取
 *        等同不存在(found=false)。key 必填非空(≤512 字节);value 可为
 *        空串(≤4MiB);business ≤256 字节。
 */
export interface PutDataRequest {
    business?: string;
    key: string;
    value: string;
    expireAt?: number;
}
/**
 * PutData 响应 data — 写入回执。响应 success=true 即已原子落盘
 *        (fsync + rename,崩溃不半写)。
 */
export interface PutDataResponse {
    business: string;
    key: string;
}
/**
 * GetData 请求 data — 查询一条数据。首次查询触发该 business 文件的
 *        懒加载(磁盘读取 + 逐行解密;文件不存在 → 空);此后命中内存 map。
 *        已过期条目等同不存在。
 */
export interface GetDataRequest {
    business?: string;
    key: string;
}
/**
 * GetData 响应 data — 查询结果。found=false 表示该 (business, key)
 *        不存在或已过期(value/updatedAt 缺省;两种 miss 不区分)。
 */
export interface GetDataResponse {
    found: boolean;
    value?: string;
    updatedAt?: number;
}
/**
 * RemoveData 请求 data — 按 key 删除一条数据(幂等:key 不存在或
 *        已过期 → removed=false,成功响应)。删除不可恢复;全程审计日志。
 */
export interface RemoveDataRequest {
    business?: string;
    key: string;
}
/**
 * RemoveData 响应 data — 删除回执。响应 success=true 即已原子落盘
 *        (写盘失败时内存回滚,数据不丢)。
 */
export interface RemoveDataResponse {
    business: string;
    key: string;
    removed: boolean;
}
/**
 * ClearBusiness 请求 data — 按业务整体清空该 business 文件的全部数据
 *        (business="" 清公共文件;不看有效期,显式删除全部条目)。幂等:
 *        文件不存在/空 → removedCount=0,成功响应。删除不可恢复;全程审计
 *        日志。落盘为仅含元数据行的空文件(不物理删文件,避免懒加载 loaded
 *        标记与磁盘存在性的竞态)。
 */
export interface ClearBusinessRequest {
    business?: string;
}
/** ClearBusiness 响应 data — 清空回执。响应 success=true 即已原子落盘。 */
export interface ClearBusinessResponse {
    business: string;
    removedCount: number;
}
export interface SyncGetSnapshotRequest {
    module: string;
    enterpriseId?: string;
}
export interface SyncApplySnapshotRequest {
    module: string;
    storeId: string;
    expectedRevision: number;
    presetVersion: number;
    payload: JsonValue;
    newIds?: string[];
    unownedIds?: string[];
}
/** 服务器单向通知，信封 noReply=true，禁止携带业务数据。 */
export interface SyncDataChanged {
    module: string;
    storeId: string;
    localRevision: number;
}
export interface SyncSnapshotResponse {
    module: string;
    storeId: string;
    localRevision: number;
    complete: boolean;
    presetVersion: number;
    itemRevisions: Record<string, number>;
    payload?: JsonValue;
    lastImport?: JsonValue;
    applied?: boolean;
    equivalentIds?: JsonValue;
    conflictGroups?: JsonValue[];
    /** 仅完整旧库重新绑定时提供原宿主基线 {storeId, localRevision}。 */
    recoveredFrom?: JsonValue;
}
/**
 * PushPolicy 请求 data — daemon 按业务号推送的一条结果。
 *        outcome=apply 时 detail 是该业务号的 6780 原文；
 *        outcome=empty 时 detail 是 {"PolicyItems":[]}；
 *        outcome=keep-cache 时 detail 为空，center 保留该业务号已有策略。
 *        roundId 是本轮 6631 顶层 Hash；253/255/263 到齐后按结果决定是否发 280，
 *        并清理明确 empty 的业务行。264 独立处理。
 */
export interface DlpPushPolicyRequest {
    revision: string;
    skeleton: string;
    detail: string;
    businessId: number;
    outcome: string;
    roundId: string;
}
/**
 * PushPolicy 响应 data — applied=false 表示 revision 与上次相同（幂等跳过）；
 *        appliedRevision 是当前已生效的 revision（首次推送成功前为空）。
 */
export interface DlpPushPolicyResponse {
    accepted: boolean;
    applied: boolean;
    appliedRevision?: string;
}
/**
 * PackageReady 由启动 center 的宿主在包下载校验、完全落盘后发送。
 *        dir 缺省时重检启动配置或当前外置包目录。
 */
export interface DlpPackageReadyRequest {
    dir?: string;
    sha256?: string;
}
/** ready 表示制品齐备并已受理，进程按现有策略开关异步启动。 */
export interface DlpPackageReadyResponse {
    ready: boolean;
    missingFiles: string[];
}
/**
 * EnableState 请求 data — daemon（genie）按服务端 `/v3/config` 的
 *        `productFeatures.EnableDlp` 解析出的 DLP 启用状态变化。
 *        disabled：立即请求 wbdlp 停止（/api/v1/public/stop）且 keepalive 启用腿
 *        置否（不再拉起）；enabled：清除标志，下一保活 tick（≤120s）自动重拉
 *        （磁盘策略与 DataMonConf.dat 保留，重新启用后无缝续用）。
 */
export interface DlpEnableStateRequest {
    enableState: string;
}
/**
 * EnableState 响应 data — accepted 表示已受理并生效（停用请求已发出 /
 *        标志已更新）。daemon 侧推送失败不推进状态缓存，下轮重推。
 */
export interface DlpEnableStateResponse {
    accepted: boolean;
}
/**
 * PushDatmon 请求 data — daemon（genie）查询 6782 并下载的 dlpconf.dat
 *        容器字节（base64）。center 验签（SHA1+RSA）→ 存 dlpconf.dat →
 *        提取 DataMonConf.dat → 原子落盘 → POST callDlpEvent(EventId=5) 通知
 *        WbDlp 重载。businessVersion 仅用于日志对账（6782 响应原值）。
 */
export interface DlpPushDatmonRequest {
    packageBase64: string;
    businessVersion: string;
}
/**
 * PushDatmon 响应 data — localVersion 是安装后容器的签名头 dwTimestamp
 *        （取不到为 "0"）；daemon 以此作为下轮 6782 查询的 BusinessVersion。
 *        apply 失败时整单 error（localVersion 不推进），daemon 重下重推。
 */
export interface DlpPushDatmonResponse {
    accepted: boolean;
    localVersion: string;
}
/**
 * ClientConfig 请求 data — daemon（genie）从 `/v3/config` 产品快照读取的
 *        `productVersion`（app_version）与 `securityAuditLog.sensitive.enabled`。
 *        center 写 `wbdlp.sqlite:b_Common_v2`：appVersion → `ExtraConfig.ClientVersion`
 *        （空串跳过）；开关 → `WbAccount.securityAuditLogSensitiveEnabled`。
 *        与策略 revision 幂等解耦，配置变化可独立落库。
 */
export interface DlpPushClientConfigRequest {
    appVersion?: string;
    securityAuditLogSensitiveEnabled: boolean;
}
/** ClientConfig 响应 data — accepted 表示已受理并落库（含值未变跳过）。 */
export interface DlpPushClientConfigResponse {
    accepted: boolean;
}
/**
 * GetSwitchState 请求 data — sandbox-cli 查询 center 当前已发布的 DLP 场景开关
 *        （gatewayOn / promptOn），替代原 cli 直读 wbdlp.sqlite，消除 cli 侧 SQLite 依赖。
 */
export interface DlpGetSwitchStateRequest {
}
/**
 * GetSwitchState 响应 data — 当前已发布生效的两个场景开关（受 EnableDlp 停用态约束），
 *        以及 sandbox-center 托管解密网关的接入信息（gatewayOn=false 时省略网关接入字段）。
 */
export interface DlpGetSwitchStateResponse {
    gatewayOn: boolean;
    promptOn: boolean;
    gatewayReady?: boolean;
    gatewayEndpoint?: string;
    gatewayAuthToken?: string;
    caBundlePath?: string;
    gatewayPrecondition?: string;
    externalDlpDir?: string;
}
/**
 * DrainGatewayBlocked 请求 data — sandbox-cli 在单条命令子进程退出时拉取并清空
 *        sandbox-center 网关为该 session_id 产生的 DLP 拦截记录，合并进 processExit 事件。
 */
export interface DlpDrainGatewayBlockedRequest {
    sessionId: string;
}
/** 单条网关 DLP 拦截记录（字段与 sandbox-cli 的 BlockedRecord 对齐）。 */
export interface DlpGatewayBlockedItem {
    host: string;
    port: number;
    scheme: string;
    reason: DecisionReason;
    decisionRecord?: DecisionRecord;
}
/** DrainGatewayBlocked 响应 data — 返回并清空该会话的待消费 DLP 拦截记录。 */
export interface DlpDrainGatewayBlockedResponse {
    records: DlpGatewayBlockedItem[];
}
/**
 * ReportProxyMetric 请求 data — sandbox-cli 产的 14 个业务字段（公共头不在此，
 *        由 center 从 genie 账号快照注入：uid→mid、enterpriseId→tenant）。center 收到后
 *        补 11 公共列、拼 CSV、攒批直发 InLong DataProxy（报表 wb_dlp_proxy_report）。
 *        url 与 cmdline 必须在 sandbox-cli 侧完成脱敏；本命令只承载指标，不得携带
 *        PIN/令牌/凭据。
 */
export interface RtpReportProxyMetricRequest {
    eventName: string;
    sid: string;
    procName: string;
    url: string;
    port: number;
    scheme: string;
    method: string;
    result: string;
    reason: string;
    detail: string;
    num: number;
    costMs: number;
    flag: number;
    cmdline?: string;
    filepath?: string;
}
/**
 * ReportProxyMetric 响应 data — accepted 表示 center 已受理本条指标；网络失败
 *        不回滚（指标类数据，center 侧攒批发送 + 加密落盘重试）。
 */
export interface RtpReportProxyMetricResponse {
    accepted: boolean;
}
/** VfsDiff 请求 data — 空。会话取自信封 session_id。 */
export interface VfsDiffRequest {
}
/**
 * 单个副本层改动条目。hostPath 是宿主 Win32 路径(盘符形态),也是
 *        apply/discard 列表里引用条目的键(大小写不敏感)。copySize 为副本
 *        大小(删除条目缺省),hostSize 为宿主当前大小(宿主不存在时缺省)。
 *        verdict 是 center 按现有规则对宿主路径重新判定的结果(修改/新增
 *        看写维度,删除看删维度),只供界面默认选择。
 *        类型事实分两侧,互不混用:新侧(副本侧)看 isDir 与 type/linkTarget,
 *        旧侧(宿主侧)看 hostType/hostLinkTarget。两侧类型不同即 git 的 T。
 */
export interface VfsDiffEntry {
    hostPath: string;
    kind: VfsChangeKind;
    isDir: boolean;
    copySize?: number;
    hostSize?: number;
    conflict: VfsConflict;
    verdict: RuleAction;
    unsupported?: string;
    renamedFrom?: string;
    renamedTo?: string;
    hostMissing: boolean;
    hostStamp?: string;
    changedBy?: string[];
    typeChange?: VfsTypeChange;
    unseen?: VfsUnseen;
    type?: string;
    linkTarget?: string;
    hostType?: string;
    hostLinkTarget?: string;
    hardlinkSource?: string;
}
/** 类型变化的两端类型,取值 "file"、"dir" 或 "link"(具体是 junction 还是符号链接看条目的 type / hostType;from 为 "link" 时宿主旧链接的具体种类由 hostType 给出)。宿主须容忍未知字符串。保留此字段只为兼容已接入的宿主,类型变化同样可由 hostType 与新侧类型推导。 */
export interface VfsTypeChange {
    from: string;
    to: string;
}
/** 宿主上盒内没见过的新增内容摘要:项数(精确)、总大小与最上层路径(最多 100 条,超出截断)。 */
export interface VfsUnseen {
    count: number;
    bytes: number;
    tops?: string[];
}
/**
 * VfsDiff 响应 data — 副本层改动全集(只读,不改副本层)。未开虚拟化的
 *        会话或副本层根不存在时 entries 为空。backupEnabled 为该会话写前备份
 *        开关:开时覆盖/删除前会备份可恢复,关时应用不可撤销。
 */
export interface VfsDiffResponse {
    entries: VfsDiffEntry[];
    backupEnabled: boolean;
    nextCursor?: string;
    hasMore?: boolean;
    pageSize?: number;
    scan?: VfsDiffScan;
    boxState?: string;
}
/**
 * 分页 diff 的扫描信息。id 标识同一次扫描(同一扫描的各页相同);changed 表示列表
 *        可能不完整或过期(扫描期间 seq 前进或 box_epoch 变化),一经为 true 保持单调;
 *        applyRunning 表示本页读取时该盒有写回任务在跑(未结条目被隐藏)。
 */
export interface VfsDiffScan {
    id: string;
    changed: boolean;
    applyRunning: boolean;
}
/** diff_summary 的三类计数,按索引条目计,不碰宿主磁盘。deleted 逐项计(被删目录与其下每一项各 1)。 */
export interface VfsSummaryCounts {
    added: number;
    modified: number;
    deleted: number;
}
/**
 * diff_summary 的一组:prefix 下一层的一个分量。path 是该组的宿主路径;exact 为 false 时
 *        modified 为上界(副本与 baseline 一致的条目要读盘才能排除)。
 */
export interface VfsSummaryGroup {
    path: string;
    counts: VfsSummaryCounts;
    exact: boolean;
}
/**
 * diff_summary 响应 data — 按 prefix 下一层分组的计数,键序。hasMore 判断是否还有下一页;
 *        不回 total。
 */
export interface VfsDiffSummaryResponse {
    groups?: VfsSummaryGroup[];
    nextCursor?: string;
    hasMore: boolean;
    boxState?: string;
}
/**
 * VfsApply 请求 data — 按用户最终选择执行。apply 里的条目写回宿主,
 *        discard 里的条目撤掉副本层改动(不碰宿主),两个列表都不含的条目
 *        不动。路径必须是当前 diff 里存在的条目,否则进 failed。同一路径
 *        同时出现在两个列表里按 failed 处理。apply 条目在 center 内部按当前
 *        副本层与宿主重新判定冲突(conflict != none),默认拒绝并进 failed
 *        (code=VFS_CONFLICT);force 里列出的路径才允许覆盖冲突条目。
 */
export interface VfsApplyRequest {
    apply?: string[];
    discard?: string[];
    expect?: VfsApplyExpect[];
    force?: string[];
    select?: VfsApplySelect;
}
/**
 * VfsApplyRequest.select — 前缀规则表。前缀按路径组件边界匹配,最长前缀优先;
 *        前缀写到文件完整路径即选单个文件;重复 prefix 返回 VFS_SELECT_INVALID;
 *        规则条数超 10000 返回 VFS_REQUEST_TOO_LARGE;default 缺省 skip。
 */
export interface VfsApplySelect {
    default?: string;
    rules?: VfsSelectRule[];
}
/** VfsApplySelect.rules 的元素。 */
export interface VfsSelectRule {
    prefix: string;
    action: string;
}
/** VfsApplyRequest.expect 的元素 — 某条 diff 条目的 hostPath 与 hostStamp。 */
export interface VfsApplyExpect {
    hostPath: string;
    hostStamp: string;
}
/** VfsApply 响应 data — 任务已受理,用 jobId 轮询 apply_status。 */
export interface VfsApplyResponse {
    jobId: string;
}
/** VfsApplyStatus 请求 data。 */
export interface VfsApplyStatusRequest {
    jobId: string;
    since?: number;
    limit?: number;
}
/**
 * VfsApplyCounts.skipped — select 规则命中 apply 但没写回而跳过的条目数:unsupported=本阶段不支持写回,
 *        denied=被规则 deny。不计入 failed。
 */
export interface VfsApplySkipped {
    unsupported: number;
    denied: number;
}
/** select 形态任务的精确计数(不受 failed[] 窗口截断影响)。pendingCleanup 同 VfsApplyStatusResponse.pendingCleanup 的条数。 */
export interface VfsApplyCounts {
    applied: number;
    discarded: number;
    pendingCleanup: number;
    failed: number;
    skipped: VfsApplySkipped;
}
/**
 * 单条处理失败。code 为结构化错误码(缺省=未分类,只看 reason):
 *        VFS_CONFLICT=宿主与副本基线冲突且未 force;VFS_HOST_CHANGED=宿主在
 *        确认后(或写回前复核时)已变化;VFS_STALE=副本在写回复制期间被改写或删除,
 *        重试 3 次仍不稳定,或目录改名的前提在受理后已变化(宿主未动,副本保留,重新
 *        diff 后可再试);VFS_HOST_BUSY=宿主文件被其他进程占用(不共享删除),有界重试
 *        后仍替换不了(宿主未动,副本保留,稍后可重试)。reason 同样以错误码为前缀。
 */
export interface VfsApplyFailure {
    hostPath: string;
    reason: string;
    code?: string;
}
/**
 * VfsApplyStatus 响应 data — 进度与结果。done/total 按条目计(apply 与
 *        discard 合计)。pendingCleanup 元素是路径字符串、不带原因,表示尚有未清理项:落地后待清理的副本、
 *        副本仍被盒内进程持有(Busy)、隔离复核发现身份已变并已还原(Changed)、身份已变且原名被重建
 *        (Quarantined)、因结算水位推迟的 CHANGED_DURING_APPLY;宿主应在盒内进程停下后再次 apply 或 discard。
 *        commitSeq 为本批备份提交点(本批有备份发生才有)。
 */
export interface VfsApplyStatusResponse {
    state: VfsJobState;
    done: number;
    total: number;
    applied: string[];
    discarded: string[];
    failed: VfsApplyFailure[];
    pendingCleanup: string[];
    commitSeq?: number;
    error?: string;
    counts?: VfsApplyCounts;
    failedByCode?: Record<string, number>;
    next?: number;
    boxState?: string;
}
/**
 * VfsDiscard 请求 data — 空。整体放弃该会话副本层(清空 drive/share/meta
 *        下内容,保留副本层根目录本身——根上有 tsbx 依赖的可继承 ACE)。
 */
export interface VfsDiscardRequest {
}
/** VfsDiscard 响应 data。 */
export interface VfsDiscardResponse {
    discarded: boolean;
}
/** VfsListPending 请求 data — 空（跨会话列表）。 */
export interface VfsListPendingRequest {
}
/**
 * 单个有未决改动的 box（会话副本层）。entryCount 为盘上快照里未结算（且未被建删对消）
 *        的条目数，不算 diff。lastModified 取盒内变更日志的最近写入时间（最新日志段文件的
 *        最后写入时间，近似值，可能略滞后于最后一条记录），缺省值 0（无未决改动或取不到）。
 */
export interface VfsPendingBox {
    sessionId: string;
    entryCount: number;
    lastModified: number;
}
/** VfsListPending 响应 data — 全部会话的未决副本层列表（只读，只扫目录）。 */
export interface VfsListPendingResponse {
    boxes: VfsPendingBox[];
}
/**
 * VfsStat 请求 data — 查询合并视图(副本层叠加宿主)下 vfsPath 的状态。
 *        vfsPath 是盒内看到的 Win32 绝对路径(盘符或 UNC)。会话取自信封 session_id。
 */
export interface VfsStatRequest {
    vfsPath: string;
}
/**
 * VfsStat 响应 data。路径不存在不是错误(exists=false,stamp="absent")。
 *        size 仅文件在场;mtime 为 Unix 秒,不存在时缺省。变化检测靠 stamp
 *        (不透明 ASCII 串),不靠 mtime。
 */
export interface VfsStatResponse {
    exists: boolean;
    isDir: boolean;
    size?: number;
    mtime?: number;
    stamp: string;
}
/**
 * VfsList 请求 data — 列出合并视图下 vfsPath 目录的直接子项(不分页、
 *        不递归、不过滤)。目录不存在回 VFS_NOT_FOUND,是文件回 VFS_NOT_DIR。
 */
export interface VfsListRequest {
    vfsPath: string;
}
/**
 * 目录条目。name 为叶子名;size 仅文件在场;mtime 为 Unix 秒;stamp 与
 *        对同一路径 stat 给出的戳同口径。
 */
export interface VfsDirEntry {
    name: string;
    isDir: boolean;
    size?: number;
    mtime?: number;
    stamp: string;
}
/** VfsList 响应 data — 按名字大小写不敏感升序。 */
export interface VfsListResponse {
    entries: VfsDirEntry[];
}
/**
 * VfsExport 请求 data — 合并视图 -> 宿主真实文件系统(单文件,同步)。
 *        realPath 不做限制;先写同目录临时文件再原子改名。overwrite 缺省
 *        false:目标已存在回 VFS_EXISTS;createParents 缺省 false。
 */
export interface VfsExportRequest {
    vfsPath: string;
    realPath: string;
    overwrite?: boolean;
    createParents?: boolean;
}
/** VfsExport 响应 data — stamp 为导出内容对应的 vfs 戳。 */
export interface VfsExportResponse {
    stamp: string;
}
/**
 * VfsImport 请求 data — 宿主真实文件 -> 合并视图(单文件,同步)。按盒内
 *        写入语义只写副本层(passthrough 范围内即写宿主),不按规则裁决、不登记
 *        自产物,apply 时按规则重判。expectStamp 非空且与目标当前戳不一致回
 *        VFS_CONFLICT("absent" 表示仅当目标仍不存在才创建)。
 */
export interface VfsImportRequest {
    realPath: string;
    vfsPath: string;
    expectStamp?: string;
    overwrite?: boolean;
    createParents?: boolean;
}
/** VfsImport 响应 data — stamp 为写入后的戳。 */
export interface VfsImportResponse {
    stamp: string;
}
/**
 * box 规格里的 vfs 块：落点由 defaultMode 与有序 scopes 决定，不接受
 *        按会话展开的占位符（一个 box 可能被多个会话共享）。
 */
export interface BoxVfsSpecBody {
    defaultMode: string;
    scopes?: VfsScope[];
}
/** box 规格，形如 { "vfs": { defaultMode, scopes } }。 */
export interface BoxSpecBody {
    vfs: BoxVfsSpecBody;
}
/**
 * box 上的未决改动概况。entryCount 为盘上快照里未结算（且未被建删对消）的条目数，
 *        不算 diff；lastModified 为盒内变更日志的最近写入时间（Unix 秒，取最新日志段文件的
 *        最后写入时间，近似值，可能略滞后于最后一条记录），没有未决改动时为 0。
 */
export interface BoxPending {
    entryCount: number;
    lastModified: number;
}
/**
 * box 归属。kind：standalone（独立 box，进 center 索引、自有生命周期、可被任意会话绑定）|
 *        session（会话专属 box，归 sessionId 所有、不进索引、随会话结束销毁，地址固定 session.<sid>）。
 *        sessionId 仅 kind=session 时有值。
 */
export interface BoxOwner {
    kind: string;
    sessionId?: string;
}
/**
 * box 的完整信息。sessions 是正在使用它的会话（会话存在期间一直算在用，
 *        与有没有进程、副本层是否干净无关；含经缺省、旧入口解析到它以及被钉住的会话）；
 *        inUse 表示 box 上有活着的盒内进程；旧入口为各会话惰性创建的 perSession box
 *        的 id 为 `session.<sid>`。
 */
export interface BoxInfo {
    boxId: string;
    root: string;
    spec: BoxSpecBody;
    /** 已弃用：只接受不传或 false，true 返回 BOX_INVALID_SPEC；回包恒为 false */
    autoRelease: boolean;
    sessions?: string[];
    inUse: boolean;
    pending: BoxPending;
    createdAt: number;
    trackChangedBy: boolean;
    owner: BoxOwner;
}
/**
 * BoxCreate 请求 data。boxId 省略时由 center 生成（字符集 [A-Za-z0-9._-]，
 *        "session." 前缀保留）；root 省略时为 <app_home>/workspace/boxes/<boxId>，须为绝对路径、
 *        无 ./..，且与其他独立 box 的 root 不互为祖先后代（BOX_INVALID_ROOT）；root 位于会话目录内或
 *        为其祖先不再拦截，属未定义行为；spec 必填；autoRelease 已弃用：只接受不传或 false，
 *        传 true 返回 BOX_INVALID_SPEC；
 *        onExists：fail（缺省，已存在返回 BOX_EXISTS）| reuse（已存在则原样返回，不比较规格）。
 *        owner 缺省 = {kind:"standalone"}（老调用方行为不变）。kind=session 时：sessionId 必填
 *        且为合法路径段；boxId 固定为 session.<sid>，带 boxId 报 BOX_INVALID_SPEC；autoRelease
 *        已弃用（只接受不传或 false，true 报 BOX_INVALID_SPEC）；spec 必填且不接受占位符；root 缺省为
 *        <会话目录>/box/（其下 meta/、fs/），可显式指定（在会话目录之外为未定义行为）；会话目录不存在
 *        BOX_NOT_FOUND；已存在按 onExists（fail → BOX_EXISTS）；只用会话专属 box 不创建
 *        <app_home>/workspace/boxes。kind=standalone 带 sessionId 报 BOX_INVALID_SPEC。
 */
export interface BoxCreateRequest {
    boxId?: string;
    root?: string;
    spec?: BoxSpecBody;
    /** 已弃用：只接受不传或 false，true 返回 BOX_INVALID_SPEC；回包恒为 false */
    autoRelease?: boolean;
    onExists?: string;
    trackChangedBy?: boolean;
    owner?: BoxOwner;
}
/** BoxCreate 响应 data — BoxInfo 的全部字段，外加 created（本次是否新建）。 */
export interface BoxCreateResponse {
    boxId: string;
    root: string;
    spec: BoxSpecBody;
    /** 已弃用：只接受不传或 false，true 返回 BOX_INVALID_SPEC；回包恒为 false */
    autoRelease: boolean;
    sessions?: string[];
    inUse: boolean;
    pending: BoxPending;
    createdAt: number;
    created: boolean;
    trackChangedBy: boolean;
    owner: BoxOwner;
}
/** BoxList 请求 data — 空。 */
export interface BoxListRequest {
}
/** BoxList 响应 data — 含旧入口为各会话惰性创建的 perSession box（id 为 session.<sid>）。 */
export interface BoxListResponse {
    boxes?: BoxInfo[];
}
/** BoxGet 请求 data。 */
export interface BoxGetRequest {
    boxId: string;
}
/**
 * BoxUpdate 请求 data — 更新规格要求 box 干净（无未决改动、无活进程），否则 BOX_NOT_CLEAN。
 *        id、root、会话关系不变；更新后所有使用它的会话的 profile 缓存失效。响应为 BoxInfo。
 *        归属转换与移动 root（owner / newBoxId / root，可单独或组合使用，不要求干净，未决改动随目录移走；
 *        身份 boxUuid 不变）：
 *        owner=standalone（会话专属 -> 独立）：newBoxId 必填（合法独立 id、不以 session. 开头，重名 BOX_EXISTS），
 *          转换后原会话改为普通绑定，autoRelease 已弃用（恒为 false）；
 *        owner=session（独立 -> 会话专属）：仅当该 box 的绑定集恰为该会话、不是 center 缺省也不被缺省引用，
 *          否则 BOX_BUSY；目标会话已有会话专属 box 时 BOX_EXISTS；转换后旧 boxId 失效（BOX_NOT_FOUND）；
 *        root：目标 root（移动，或转换时给新 root），限同卷，目标须不存在或为空目录，否则 BOX_INVALID_ROOT
 *          （跨卷：不支持跨卷移动）；不带则原地不动；
 *        newBoxId 用于其余情形、owner 非法，或 autoRelease=true（已弃用）：BOX_INVALID_SPEC；
 *        box 上有活的盒内进程或进行中的写回：BOX_BUSY。
 *        过程用意图记录落盘，被杀后重启或重发同一请求收敛到已完成或未开始；移动 root 后分页游标失配，
 *        宿主按 VFS_CURSOR_INVALID 重新分页。
 */
export interface BoxUpdateRequest {
    boxId: string;
    spec?: BoxSpecBody;
    /** 已弃用：只接受不传或 false，true 返回 BOX_INVALID_SPEC；回包恒为 false */
    autoRelease?: boolean;
    trackChangedBy?: boolean;
    owner?: BoxOwner;
    newBoxId?: string;
    root?: string;
}
/**
 * BoxDestroy 请求 data。perSession box（session.<sid>）必须带 force，否则 BOX_BUSY
 *        （会话自有 box 需显式 force；日常回收仍由 cli 的会话清理负责）；
 *        有活进程或被缺省引用：一律 BOX_BUSY（force 也不放行）；
 *        仍有会话在使用：不带 force 时 BOX_BUSY，带 force 时允许，这些会话之后解析一律
 *        fail-closed（VFS_UNAVAILABLE），直到被重新 set_box 或 unset_box；有未决改动且
 *        未带 discardPending：BOX_NOT_CLEAN；root 删不掉：BOX_BUSY，box 保留。
 */
export interface BoxDestroyRequest {
    boxId: string;
    discardPending?: boolean;
    force?: boolean;
}
/** BoxDestroy 响应 data。 */
export interface BoxDestroyResponse {
    destroyed: boolean;
}
/**
 * BoxSetDefault 请求 data — box 必填：已存在 box 的 id（否则 BOX_NOT_FOUND），
 *        或 ""（不使用 box；null 作为别名同样接受）。「不带」与 "" 的区分在 handler 里按 JSON
 *        键是否在场判断（不带 box 键返回错误）。
 */
export interface BoxSetDefaultRequest {
    box?: string;
}
/** BoxUnsetDefault 请求 data — 空。撤销缺省，回落到旧入口 SetRulesConfig.vfs。 */
export interface BoxUnsetDefaultRequest {
}
/** BoxGetDefault 请求 data — 空。 */
export interface BoxGetDefaultRequest {
}
/**
 * BoxGetDefault 响应 data。box 缺省不带表示未设置（此时由旧入口决定）；
 *        box 为 "" 表示缺省不使用 box；box 为 id 表示缺省引用该 box。
 *        source：default（缺省已设置）| legacy（未设置，回落旧入口）。
 */
export interface BoxGetDefaultResponse {
    box?: string;
    source: string;
}
/** BoxSetDefault / BoxUnsetDefault 响应 data。 */
export interface BoxDefaultAck {
    ok: boolean;
}
/**
 * SessionSetBox 请求 data — 显式选择会话所用的 box，box 必填：id 或 ""（不使用 box；null 作为别名同样接受）。
 *        只影响之后启动的进程；当前 box 有活进程、而新选择会换成别的 box 时需要 force，
 *        否则 BOX_SESSION_ACTIVE；目标 box 不存在时 BOX_NOT_FOUND。
 *        也可以选带 box.json 的会话专属 box（session.<sid>）；它被第二个会话绑定的组合行为未定义，接口不拦。
 *        没有 box.json 的旧入口专属 box 不可选（BOX_NOT_FOUND）。
 */
export interface SessionSetBoxRequest {
    box?: string;
    force?: boolean;
}
/**
 * SessionUnsetBox 请求 data — 撤销显式选择，回到跟随缺省及旧入口（钉住规则照常适用）。
 *        force 的规则同 SessionSetBox。
 */
export interface SessionUnsetBoxRequest {
    force?: boolean;
}
/** SessionGetBox 请求 data — 空（会话取自信封 session_id）。 */
export interface SessionGetBoxRequest {
}
/**
 * SessionGetBox 响应 data — 会话当前的解析结果及来自哪一层。box 为 id 或 ""（不使用）；
 *        旧入口为 perSession 时返回 session.<sid>（尚未创建也照样返回）。
 *        source：session | default | legacy。
 */
export interface SessionGetBoxResponse {
    box?: string;
    source: string;
}
/** SessionSetBox / SessionUnsetBox 响应 data。 */
export interface SessionBoxAck {
    ok: boolean;
}
/**
 * BoxVfsDiff 请求 data。cursor、pageSize、prefix 三者都不带时一次性全量(形态不变);
 *        带任意一个即分页形态。宿主须先查到 feature sandbox.vfs.scale.v1 再带这三个字段。
 */
export interface BoxVfsDiffRequest {
    boxId: string;
    cursor?: string;
    pageSize?: number;
    prefix?: string;
}
/**
 * BoxVfsDiffSummary 请求 data。固定只按 prefix 下一层分组;limit 为一页最多的组数
 *        (缺省 1000、上限 10000)。宿主须先查到 feature sandbox.vfs.scale.v1。
 */
export interface BoxVfsDiffSummaryRequest {
    boxId: string;
    cursor?: string;
    limit?: number;
    prefix?: string;
}
/** BoxVfsApply 请求 data — 字段含义同 VfsApplyRequest。 */
export interface BoxVfsApplyRequest {
    boxId: string;
    apply?: string[];
    discard?: string[];
    expect?: VfsApplyExpect[];
    force?: string[];
    select?: VfsApplySelect;
}
/** BoxVfsApplyStatus 请求 data。 */
export interface BoxVfsApplyStatusRequest {
    boxId: string;
    jobId: string;
    since?: number;
    limit?: number;
}
/** BoxVfsDiscard 请求 data — 整体放弃该 box 的副本层。 */
export interface BoxVfsDiscardRequest {
    boxId: string;
}
/** BoxVfsStat 请求 data。 */
export interface BoxVfsStatRequest {
    boxId: string;
    vfsPath: string;
}
/** BoxVfsList 请求 data。 */
export interface BoxVfsListRequest {
    boxId: string;
    vfsPath: string;
}
/** BoxVfsExport 请求 data — 字段含义同 VfsExportRequest。 */
export interface BoxVfsExportRequest {
    boxId: string;
    vfsPath: string;
    realPath: string;
    overwrite?: boolean;
    createParents?: boolean;
}
/** BoxVfsImport 请求 data — 字段含义同 VfsImportRequest。 */
export interface BoxVfsImportRequest {
    boxId: string;
    realPath: string;
    vfsPath: string;
    expectStamp?: string;
    overwrite?: boolean;
    createParents?: boolean;
    changedBy?: string;
}
/** BoxVfsListPending 请求 data — 空。 */
export interface BoxVfsListPendingRequest {
}
/** 有未决改动的 box。sessionIds 为使用它的会话（可为空，例如会话已清理但改动被保留）。 */
export interface BoxVfsPendingBox {
    boxId: string;
    sessionIds?: string[];
    entryCount: number;
    lastModified: number;
}
/** BoxVfsListPending 响应 data — 全部有未决改动的 box（显式 box 与 perSession box）。 */
export interface BoxVfsListPendingResponse {
    boxes?: BoxVfsPendingBox[];
}
/**
 * 文件系统业务错误。kind 是跨平台、跨语言的唯一语义契约；message 供人读；
 *        osCode 只在排障时透传，核心逻辑不依赖。
 */
export interface FsError {
    kind: FsErrorKind;
    message: string;
    osCode?: number;
}
/** FsStat 请求 data。 */
export interface FsStatRequest {
    boxId: string;
    path: string;
    followLinks?: boolean;
}
/**
 * FsStat 响应 data。ok=false 时只有 fsError；成功时其余字段在场。
 *        mtime 为纳秒精度（Windows FILETIME 100ns 有效位保留；macOS 取 st_mtimespec）；
 *        stamp 是文件标识与视图代际的不透明串，只用于判「变没变」，不得当路径或键解析；
 *        landing 为跟随后路径的落点（redirect / passthrough）。
 */
export interface FsStatResponse {
    ok: boolean;
    fsError?: FsError;
    kind?: FsNodeKind;
    size?: number;
    mtimeSec?: number;
    mtimeNsec?: number;
    stamp?: string;
    landing?: string;
}
/** FsRead 请求 data。length 上限 3 MiB（base64 后 ≤ 4 MiB，留足单帧余量）。 */
export interface FsReadRequest {
    boxId: string;
    path: string;
    offset: number;
    length: number;
}
/**
 * FsRead 响应 data。dataBase64 为本次读到的字节；eof 表示已到文件末尾；
 *        totalSize 为打开时的大小；stamp 同 stat。
 */
export interface FsReadResponse {
    ok: boolean;
    fsError?: FsError;
    dataBase64?: string;
    bytesRead?: number;
    eof?: boolean;
    totalSize?: number;
    stamp?: string;
}
/**
 * FsReaddir 请求 data。分页按编码后字节预算与条目数双重截断；
 *        maxEntries 缺省 1000，maxResponseBytes 上限 2 MiB。
 */
export interface FsReaddirRequest {
    boxId: string;
    path: string;
    cursor?: string;
    maxEntries?: number;
    maxResponseBytes?: number;
}
/** 目录项。name 为显示名；kind 平台中立。 */
export interface FsDirEntry {
    name: string;
    kind: FsNodeKind;
}
/** FsReaddir 响应 data。hasMore=true 时必须带 nextCursor。 */
export interface FsReaddirResponse {
    ok: boolean;
    fsError?: FsError;
    entries?: FsDirEntry[];
    hasMore?: boolean;
    nextCursor?: string;
}
/**
 * FsWrite 请求 data。数据由调用方给字节，不接受宿主 sourcePath（避免
 *        借写权限搬运任意宿主文件）；dataBase64 解码后上限 3 MiB。
 *        createParents=true 时逐级建缺失父目录，每级各走一次解析、裁决、访问。
 */
export interface FsWriteRequest {
    boxId: string;
    path: string;
    dataBase64: string;
    createParents?: boolean;
    changedBy?: string;
}
/** FsWrite 响应 data。成功时 mtime / stamp / landing 与写后的视图一致。 */
export interface FsWriteResponse {
    ok: boolean;
    fsError?: FsError;
    bytesWritten?: number;
    mtimeSec?: number;
    mtimeNsec?: number;
    stamp?: string;
    landing?: string;
}
/**
 * FsMkdir 请求 data。recursive=true 时逐级建；已存在的目录不报错，
 *        返回 created=false；非递归且目标已存在回 already_exists。
 */
export interface FsMkdirRequest {
    boxId: string;
    path: string;
    recursive?: boolean;
}
/** FsMkdir 响应 data。 */
export interface FsMkdirResponse {
    ok: boolean;
    fsError?: FsError;
    created?: boolean;
}
/** FsRealpath 请求 data。 */
export interface FsRealpathRequest {
    boxId: string;
    path: string;
}
/**
 * FsRealpath 响应 data。realPath 为规范逻辑路径（Windows Win32 形态，
 *        macOS POSIX 形态），不暴露任何副本层物理路径；目标不存在回 not_found。
 */
export interface FsRealpathResponse {
    ok: boolean;
    fsError?: FsError;
    realPath?: string;
    landing?: string;
}
/**
 * QueryMetrics 请求 data — 拉取 center IPC 性能全量快照（宿主周期轮询用）。
 *        无字段（预留 window 选择位，当前恒返回 cumulative + lastWindow 双口径）。
 */
export interface QueryMetricsRequest {
}
/**
 * QueryMetrics 响应 data — snapshotJson 为自由 JSON 字符串（宿主 parse）。
 *        刻意用 JSON 字符串而非专用结构：指标维度随版本演进，免改 proto/codegen
 *        （对齐 677e22ea ProcessExit.metrics 的 map 透传精神）。顶层结构：
 *        { uptimeSecs, startedAtUnixMs, cumulative: {...}, lastWindow: {...}|null,
 *          health: { status: "ok"|"degraded", reasons: [...] } }。
 */
export interface QueryMetricsResponse {
    snapshotJson: string;
}
/**
 * QuerySessionMetrics 请求 data — 按 session(+pid) 查 L3 决策分桶快照。
 *        供 sandbox-cli executor 在进程退出时单次消费（Path A：指标随
 *        ProcessExit.metrics 透传宿主）。pid 缺省 = 该 session 全 pid
 *        聚合（含子进程与并发进程，窗口差值勿跨进程求和）。
 */
export interface QuerySessionMetricsRequest {
    sessionId: string;
    pid?: number;
}
/**
 * QuerySessionMetrics 响应 data — 决策 IPC 累计计数与耗时。
 *        桶随该 (session,pid) 的首条决策懒创建，故 per-pid 精确查询时计数即
 *        该进程生命周期总量，无需 baseline 差值；调用方须用 firstSeenMs 校验
 *        桶出生时间不早于本进程 spawn 时间（防同 session 内 pid 复用残留
 *        污染），校验失败按无数据降级。found=false 表示该 session(+pid) 无
 *        任何决策桶（计数全 0；「从未见过」与「已清理」不区分）。
 */
export interface QuerySessionMetricsResponse {
    decideCount: number;
    decideCostUsTotal: number;
    decideFileCount: number;
    decideNetworkCount: number;
    decideCommandCount: number;
    found: boolean;
    firstSeenMs: number;
    decideFileBatchCount?: number;
}
/**
 * OpenBrokerExecution 请求 data — 为一次实际执行尝试创建 capability 上下文。
 *        turnId 标识会话轮次，toolCallId 标识工具调用，二者生命周期不同、不可
 *        合并。enableFileBackup 在创建时绑定执行快照，仅可信宿主可提交。
 */
export interface OpenBrokerExecutionRequest {
    sessionId: string;
    turnId: string;
    toolCallId: string;
    executionAttemptId: string;
    expiresInMs: number;
    allowedCommandFamilies: string[];
    enableFileBackup?: boolean;
    deferDirectoryReads?: boolean;
    tokenId?: string;
    bulkDeleteThreshold?: number;
    bulkDeleteApproved?: boolean;
}
/** OpenBrokerExecution 响应 data — 返回 Broker 数据面地址和 capability。 */
export interface OpenBrokerExecutionResponse {
    brokerAddress: string;
    capability: string;
    expiresAtMs: number;
    protocolVersion: number;
}
/** Windows CLI 在目标仍挂起时绑定宿主已登记的 execution；普通执行不要求 token。 */
export interface BindNativeDeleteExecutionRequest {
    executionAttemptId: string;
    processId: number;
}
/** Windows 删除动作数据面。身份由连接对端 PID/创建时间取得；不从 data 或环境取 session/attempt。 */
export interface NativeDeleteRequest {
    operation: string;
    path?: string;
    reservationId?: string;
    childProcessId?: number;
    outcomes?: NativeDeleteOutcome[];
    isDirectory?: boolean;
}
/** 删除结果事实。pending/unknown 保留占用且禁止自动重跑；deleted 才进入事实表。 */
export interface NativeDeleteOutcome {
    reservationId: string;
    status: string;
}
/** 将 CLI 为本次执行解析的禁运路径快照登记到 Center。 */
export interface SetBrokerForbiddenExecPathsRequest {
    executionAttemptId: string;
    paths: string[];
}
/** CLI 退出时尝试封口。只有无拦截记录且无在途裁决的单次执行才能封口。 */
export interface SealQuietBrokerExecutionRequest {
    executionAttemptId: string;
}
/** sealed 为 true 时，此执行未见任何 Broker 拦截且不会再接收新裁决。 */
export interface SealQuietBrokerExecutionResponse {
    sealed: boolean;
}
/** RenewBrokerExecution 请求 data — 为长时间执行续租 capability。 */
export interface RenewBrokerExecutionRequest {
    executionAttemptId: string;
    expiresInMs: number;
}
/** RenewBrokerExecution 响应 data — 返回新的过期时间。 */
export interface RenewBrokerExecutionResponse {
    executionAttemptId: string;
    expiresAtMs: number;
}
/** CloseBrokerExecution 请求 data — 关闭一次执行尝试并吊销 capability。 */
export interface CloseBrokerExecutionRequest {
    executionAttemptId: string;
    exitCode?: number;
}
/** CloseBrokerExecution 响应 data — 幂等关闭回执。 */
export interface CloseBrokerExecutionResponse {
    executionAttemptId: string;
    closed: boolean;
}
/** QueryBrokerRecords 请求 data — 查询当前 session/attempt 可见的记录。 */
export interface QueryBrokerRecordsRequest {
    executionAttemptId: string;
    cursor: string;
    limit: number;
}
/**
 * BrokerRecord 是一次 Broker 决策或操作记录，payloadJson 保留旧产品投影所需
 *        的扩展字段，避免迁移期间丢失旧 report/DecisionRecord 信息。
 */
export interface BrokerRecord {
    recordId: string;
    sessionId: string;
    turnId: string;
    toolCallId: string;
    executionAttemptId: string;
    operation: string;
    path: string;
    decision: string;
    error?: string;
    payloadJson?: string;
    createdAtMs: number;
}
/** QueryBrokerRecords 响应 data — query+ack 的分页结果。 */
export interface QueryBrokerRecordsResponse {
    records: BrokerRecord[];
    nextCursor?: string;
}
/** AckBrokerRecords 请求 data — 仅确认记录投递，不对文件副作用做幂等去重。 */
export interface AckBrokerRecordsRequest {
    recordIds: string[];
}
/** AckBrokerRecords 响应 data — 记录确认回执。 */
export interface AckBrokerRecordsResponse {
    recordIds: string[];
}
/** Broker 数据面首帧握手。服务端成功后永久锁定该连接的 capability 上下文。 */
export interface BrokerHandshakeRequest {
    capability: string;
    executionAttemptId: string;
    protocolVersion: number;
    runtime: string;
    maxProtocolVersion?: number;
}
/** Broker 数据面握手响应。 */
export interface BrokerHandshakeResponse {
    accepted: boolean;
    protocolVersion: number;
    expiresAtMs: number;
    persistentRequests?: boolean;
}
/**
 * Broker 数据面消息信封。capability 只允许出现在首帧；后续请求由连接上下文
 *        取得 capability，不接受请求重新绑定。
 */
export interface BrokerIpcMessage {
    messageId: string;
    command: string;
    capability?: string;
    executionAttemptId: string;
    data?: JsonValue;
    success?: boolean;
    error?: string;
    errorCode?: BrokerErrorCode;
}
/** file_token 数据请求。字段保持现有 JSON Broker 请求语义。 */
export interface BrokerFileTokenRequest {
    requestId: string;
    operation: string;
    path: string;
    runtime?: string;
    brokerTraceId?: string;
    followSymlinks?: boolean;
    postDenyProbe?: boolean;
    processChain?: string[];
}
/** file_token 数据响应。matchedRuleJson/approvalAccessJson 兼容旧产品投影字段。 */
export interface BrokerFileTokenResponse {
    requestId: string;
    ok: boolean;
    operation: string;
    path: string;
    normalisedPath: string;
    decision: string;
    token?: string;
    inspectionPath?: string;
    matchedRuleJson?: string;
    approvalAccessJson?: string;
    approvedByUser?: boolean;
    error?: string;
    followSymlinks?: boolean;
    nativeWriteScope?: BrokerNativeWriteScope;
}
/** 本地写直通证明；共享状态代次、存活位和过期时间须同时有效。 */
export interface BrokerNativeWriteScope {
    root: string;
    statePath: string;
    epoch: string;
    centerPid: number;
    centerBirth: string;
}
/** 单项 Host operation 请求。每次只处理一个旧 operation。 */
export interface BrokerFileOperationRequest {
    requestId: string;
    operation: string;
    path?: string;
    from?: string;
    to?: string;
    deleteMode?: string;
    recursive?: boolean;
    force?: boolean;
    mode?: number;
    symbolic?: boolean;
    runtime?: string;
    safeDeleteReportPath?: string;
    renameFlags?: number;
    copyFlags?: number;
    fromDirectory?: string;
    toDirectory?: string;
    fromName?: string;
    toName?: string;
    descriptorCount?: number;
    renameToken?: string;
    succeeded?: boolean;
    directoryOnly?: boolean;
    processChain?: string[];
}
/** 单项 Host operation 响应。旧逐项结果字段保持可投影。 */
export interface BrokerFileOperationResponse {
    requestId: string;
    ok: boolean;
    operation: string;
    path: string;
    normalisedPath: string;
    decision: string;
    to?: string;
    normalisedTo?: string;
    deleteMode?: string;
    policyReason?: string;
    approvedByUser?: boolean;
    sourceApprovedByUser?: boolean;
    toApprovedByUser?: boolean;
    matchedRuleJson?: string;
    toMatchedRuleJson?: string;
    toDeleteDecision?: string;
    toDeleteMatchedRuleJson?: string;
    error?: string;
    errorCode?: string;
    nativeErrno?: number;
    renameToken?: string;
}
/** 写完成通知。服务端只消费已登记 candidate，不信任客户端自报 existedBefore。 */
export interface BrokerFileWriteCompletedRequest {
    requestId: string;
    operation: string;
    path: string;
    runtime?: string;
    processChain?: string[];
}
/** 写完成响应。 */
export interface BrokerFileWriteCompletedResponse {
    requestId: string;
    ok: boolean;
    operation: string;
    path: string;
    decision: string;
}
/** 程序策略查询请求。命令 argv 由可信上下文和客户端共同提供，规则裁决由 Center 完成。 */
export interface BrokerProgramCheckRequest {
    requestId: string;
    command: string;
    argv: string[];
    runtime?: string;
}
/** 程序策略查询响应。 */
export interface BrokerProgramCheckResponse {
    requestId: string;
    ok: boolean;
    decision: string;
    error?: string;
    matchedRuleJson?: string;
    reason?: string;
}
