import { TurnCreditAlertBounds, TurnCreditAlertEdition, TurnCreditAlertUserPreference } from './types/turn-credit-alert.js';
export interface TurnCreditAlertPolicy {
    /** 最终是否提醒（后台总开关 && 用户开关 && 非「默认不限制且未自定义」） */
    enabled: boolean;
    /** 生效阈值；enabled=false 时仍给出，便于设置页展示 */
    threshold: number;
    /** 当前版本的可设置范围 */
    bounds: TurnCreditAlertBounds;
    /**
     * 云配声明默认不限制（defaultThreshold 为 null / 0）。
     * 此时 bounds.defaultThreshold 仍给出兜底值，供用户切到「自定义」时作初始值。
     */
    defaultUnlimited: boolean;
    /** threshold 的来源 */
    source: 'user' | 'cloud' | 'builtin';
    /** 用户自定义值超出当前范围，生效值已收敛到边界（存储未改） */
    clamped: boolean;
    /** 云配是否允许用户覆盖 */
    userOverrideAllowed: boolean;
}
export interface ResolveTurnCreditAlertPolicyInput {
    /** ProductFeature.TurnCreditAlert 是否开启（调用方按「缺 key 视为开启、仅显式 false 关闭」折算） */
    featureEnabled: boolean;
    /** productFeaturesConfig.TurnCreditAlert 原始值（未校验） */
    cloudConfig: unknown;
    edition: TurnCreditAlertEdition;
    /** 用户原始偏好或 prompt meta（未校验） */
    user?: unknown;
}
export declare function isPositiveSafeInteger(value: unknown): value is number;
/**
 * 设置页下拉的预设阶梯阈值（#225883）：按版本取预设，并过滤掉超出当前 [min, max] 的档位。
 */
export declare function resolveTurnCreditAlertPresetThresholds(bounds: Pick<TurnCreditAlertBounds, 'min' | 'max'>, edition: TurnCreditAlertEdition): number[];
/**
 * 把任意输入收窄为用户偏好：enabled 只认布尔、threshold 只认正整数，其余回落默认。
 * 同时用于 daemon 偏好读取与 CLI prompt meta 解析，不抛异常。
 */
export declare function sanitizeTurnCreditAlertUserPreference(raw: unknown): TurnCreditAlertUserPreference;
/**
 * 解析单轮积分提醒的生效策略。
 * 优先级：后台总开关 > 用户配置 > 云配默认值 > 代码兜底。纯函数、不抛异常。
 */
export declare function resolveTurnCreditAlertPolicy(input: ResolveTurnCreditAlertPolicyInput): TurnCreditAlertPolicy;
