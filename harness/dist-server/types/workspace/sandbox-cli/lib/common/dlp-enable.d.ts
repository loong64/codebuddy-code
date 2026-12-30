/**
 * DLP 启用开关（服务端 `/v3/config` 的 `data.productFeatures.EnableDlp`）与企业账号判定。
 *
 * 这是 DLP 策略链（6625/6631/6780/6782 拉取）、安全中心开关门控与 wbdlp 引擎的
 * **唯一**启用判定源。
 *
 * 本模块是纯函数、零依赖，全仓统一复用同一套 EnableDlp 与企业账号判定口径。
 *
 * 三态语义：
 *   - `enabled`      远端配置已确认，且 `EnableDlp !== false`（为 `true` 或缺失/未下发均视为开启）
 *   - `disabled`     远端配置已确认，且 `EnableDlp === false`（仅明确拉到 `false` 才关闭）
 *   - `undetermined` 远端配置未形成权威结论（pending / failed / 无 coordinator）——
 *                    不得据此启停任何东西，保持原状等待下一次触发
 */
/** `productFeatures` 里的开关键名。 */
export declare const DLP_ENABLE_FEATURE_KEY = "EnableDlp";
/** wbdlp.sqlite 场景开关行 key，与 sandbox-core `dlp_switch.rs::SWITCH_ROW_KEY` 同口径。 */
export declare const SWITCH_ROW_KEY = "WbDlp.switch.state";
export type DlpEnableState = 'enabled' | 'disabled' | 'undetermined';
/** 判断企业账号所需的最小账号字段（兼容 `@genie/agent-sdk` 的 `Account`）。 */
export interface DlpAccountLike {
    uid?: string;
    type?: string;
    enterpriseId?: string;
}
/**
 * 唯一企业账号判定：存在非空 `enterpriseId`，且 `enterpriseId` 与 `type`（trim 后）均不为 `'personal'`。
 * 个人版、未登录及 `personal` 占位账号均返回 `false`。
 */
export declare function isEnterpriseDlpAccount(account: DlpAccountLike | undefined | null): boolean;
/**
 * 规范化 uid 以安全地作为目录名拼接：去首尾空白、剥可能的 `u:` 身份前缀，
 * 拒绝空值与任何含路径分隔符 / 盘符 / `.` / `..` 的值（防目录穿越）。
 *
 * 与 `workbuddy-server`、`agent-cli` 的 wbdlp 场景开关读取共用同一口径。
 */
export declare function normalizeSecurityUid(uid: string | undefined): string | undefined;
/**
 * 远端产品配置的只读视图（`WorkbuddyAuthProductCoordinator` 的子集，
 * 与 asset-cloud-sync-gate / wecom-edition 等既有 gate 同形）。
 */
export interface DlpEnableCoordinator {
    /** 'resolved' 才表示当前账号的远端配置已形成权威结论。 */
    getRemoteProductConfigurationStatus?(): 'pending' | 'resolved' | 'failed' | string | undefined;
    /** 远端 productFeatures（overlay 未到达为 undefined）。 */
    getRemoteProductFeatures?(): Record<string, unknown> | undefined;
    /** 远端配置/执行快照变化事件（可选；有则用于"配置一到就同步"）。返回 Disposable（鸭子类型）。 */
    onExecutionProductChanged?: (listener: () => void) => unknown;
}
/**
 * 解析 EnableDlp 启用状态。
 *
 * 只有 `resolved` 才下结论：其余（含 coordinator 缺失/抛错）一律 `undetermined`，
 * 避免远端配置尚在拉取时误停引擎（冷启动/切号/断网都会经历 pending/failed）。
 */
export declare function resolveDlpEnableState(coordinator: DlpEnableCoordinator | undefined | null): DlpEnableState;
/**
 * 返回日志用的 EnableDlp 字段状态，不输出 productFeatures 其它内容。
 * `missing` 与 `false` 必须区分，便于判断服务端是否下发了开关字段。
 */
export declare function describeDlpEnableFeature(coordinator: DlpEnableCoordinator | undefined | null): string;
