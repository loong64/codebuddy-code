export { buildPowerShellSafeDeleteEnv, buildSafeDeleteEnv, type SafeDeleteEnvBuildOptions } from './safe-delete-env';
export { buildSandboxSafeDeletePosixBootstrap as buildSafeDeletePosixBootstrap, } from '../../../workspace/sandbox-cli/lib/node/runtime/shell-runtime-bootstrap.js';
export { isSafeDeleteHelperProcessExecRecord, isSafeDeleteHelperPath, } from '../../../workspace/sandbox-cli/lib/node/safe-delete/safe-delete-attribution.js';
export { appendSafeDeleteReportEvent, attachSafeDeleteReportEvents, ensureSafeDeleteReportPath, readSafeDeleteReport, SAFE_DELETE_REPORT_ENV, type SafeDeleteReportEvent, } from '../../../workspace/sandbox-cli/lib/node/safe-delete/safe-delete-report.js';
export { logSafeDeleteInjection, parseSafeDeleteBulkThreshold, resolveSafeDeleteRuntimeConfig, resolveSafeDeleteRuntimeEnabled, type SafeDeleteRuntimeConfig, } from './safe-delete-settings';
export { approveSafeDeleteBulkGuard, createSafeDeleteBulkGuardContext, readBulkGuardSignalFile, rejectSafeDeleteBulkGuard, } from './bulk-guard/service';
export { SAFE_DELETE_BULK_STATE_DIR_NAME, type SafeDeleteBulkGuardSignal as BulkGuardSignal } from '../../../workspace/sandbox-cli/lib/node/safe-delete/safe-delete-bulk-guard.js';
export { DEFAULT_SAFE_DELETE_BULK_THRESHOLD } from '../../../workspace/sandbox-cli/lib/common/presets/safe-delete-policy.js';
export { resolveWindowsRecycleBinAuditPath, filterSafeDeleteTempProbeNoise, matchesSafeDeleteEscalationCommand, parseSafeDeleteBulkConfirmInfo, shouldEscalateSafeDeleteBulkConfirm, shouldEscalateSafeDeleteFailClosed, normalizeWindowsShellPathForAudit, SAFE_DELETE_BULK_CONFIRM_MARKER_RE, SAFE_DELETE_FAIL_CLOSED_MARKER_RE, type SafeDeleteBulkConfirmInfo, } from '../../../workspace/sandbox-cli/lib/node/safe-delete/safe-delete-sandbox-helpers.js';
/**
 * 从 sandbox 配置判定 safe-delete 运行时是否启用。
 *
 * 默认启用（fail-open）：未配置或读取失败时返回 true，
 * 只有显式设为 false 才禁用。
 */
