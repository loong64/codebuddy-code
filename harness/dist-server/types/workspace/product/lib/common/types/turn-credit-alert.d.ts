/**
 * 单轮对话积分消耗上限提醒（#85604）的共享类型与内置默认值。
 *
 * 宿主（WorkBuddy daemon）与 CLI 通过 prompt `_meta[TURN_CREDIT_ALERT_META_KEY]`
 * 传递能力声明；CLI 只在收到声明的轮次启用提醒，未声明的宿主/架构完全不受影响。
 */
export type TurnCreditAlertEdition = 'personal' | 'ioa';
export interface TurnCreditAlertBounds {
    /** 未自定义时生效的默认阈值 */
    defaultThreshold: number;
    /** 用户可设置的下限（含） */
    min: number;
    /** 用户可设置的上限（含）；未下发时不限制上限 */
    max?: number;
}
/**
 * 云配单版本配置。`defaultThreshold` 为 `null` 或 `0` 表示默认不限制：
 * 用户未自定义时不提醒，用户自定义阈值仍按 [min, max] 生效。
 */
export interface TurnCreditAlertCloudEditionConfig {
    defaultThreshold?: number | null;
    min?: number;
    max?: number;
}
/** productFeaturesConfig.TurnCreditAlert 的结构；所有字段均可缺省 */
export interface TurnCreditAlertCloudConfig {
    personal?: TurnCreditAlertCloudEditionConfig;
    ioa?: TurnCreditAlertCloudEditionConfig;
    /** false 时忽略用户配置（企业锁定），默认 true */
    allowUserOverride?: boolean;
}
/**
 * 用户原始偏好：threshold=null 表示未自定义、跟随云配默认值。
 * 设置页两种选择的落盘形态：自定义阈值 `{enabled:true, threshold:N}`、
 * 不提醒 `{enabled:false, threshold:保留上次自定义值}`。
 */
export interface TurnCreditAlertUserPreference {
    enabled: boolean;
    threshold: number | null;
    /**
     * 仅界面用（#225883）：用户通过「自定义阈值」内联输入显式保存时为 'custom'。
     * 阈值数值恰好等于某个预设档时，用它保留自定义项选中态与编辑回填；
     * 缺省表示按阈值数值匹配预设档。不参与提醒判定。
     */
    source?: 'custom';
}
/** 宿主写入 prompt `_meta` 的能力声明 */
export type TurnCreditAlertMeta = TurnCreditAlertUserPreference;
export declare const TURN_CREDIT_ALERT_META_KEY = "codebuddy.ai/turnCreditAlert";
/** WorkBuddy 偏好存储 key */
export declare const TURN_CREDIT_ALERT_PREFERENCE_KEY = "turnCreditAlert";
/**
 * 宿主向运行中会话推送最新偏好的 ACP 扩展方法（#85604 需求 §7「从下一次提醒判定起生效」）。
 *
 * params: `{ sessionId, preference: TurnCreditAlertUserPreference }`；CLI 失效本轮策略缓存并按
 * 新阈值重算下一次提醒点。宿主（daemon）与 CLI 共用此常量。
 */
export declare const TURN_CREDIT_ALERT_PREFERENCE_METHOD = "_codebuddy.ai/turnCreditAlertPreference";
export declare const TURN_CREDIT_ALERT_DEFAULT_USER_PREFERENCE: Readonly<TurnCreditAlertUserPreference>;
/** 代码兜底：云配缺省或非法时使用；无上限限制 */
export declare const TURN_CREDIT_ALERT_BUILTIN_BOUNDS: Readonly<Record<TurnCreditAlertEdition, Readonly<TurnCreditAlertBounds>>>;
/**
 * 设置页下拉的预设阶梯阈值（#225883）。
 * 展示时按当前 bounds（min/max）过滤；个人版 50/200/400/800，iOA 版 200/800/1200/2000。
 */
export declare const TURN_CREDIT_ALERT_PRESET_THRESHOLDS: Readonly<Record<TurnCreditAlertEdition, readonly number[]>>;
