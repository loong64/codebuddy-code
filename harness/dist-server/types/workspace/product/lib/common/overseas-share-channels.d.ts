/** 支持的海外社媒分享渠道标识（与 `@genie/cb-chat-ui` `ShareChannel` 枚举值对齐）。 */
export type OverseasSocialChannelKey = 'twitter' | 'facebook' | 'telegram' | 'linkedin' | 'reddit' | 'discord' | 'slack';
/** `productFeaturesConfig.OverseasShareChannels` 允许的远端 / 本地原始配置形态。 */
export interface OverseasShareChannelsConfig {
    channels?: readonly string[];
}
export interface ResolvedOverseasShareChannels {
    readonly channels: readonly OverseasSocialChannelKey[];
}
/**
 * 默认展示的海外社媒分享渠道列表（Issue #214698）：
 * - 默认下架 discord（保留渠道实现，云控配回 `'discord'` 即可零发版恢复）
 * - 默认开启 twitter / facebook / telegram / reddit / linkedin / slack
 */
export declare const DEFAULT_OVERSEAS_SOCIAL_CHANNELS: readonly OverseasSocialChannelKey[];
/**
 * 从 `productFeaturesConfig`（或已解包的 `OverseasShareChannels` 字段）解析海外社媒分享渠道配置。
 *
 * 约定：
 * - 未下发 / 非法值：回退 `DEFAULT_OVERSEAS_SOCIAL_CHANNELS`；
 * - 显式下发空数组 `[]`：隐藏全部海外社媒渠道；
 * - 兼容直接下发数组 `string[]` 或对象 `{ channels }`。
 */
export declare function resolveOverseasShareChannels(productFeaturesConfig: unknown): ResolvedOverseasShareChannels;
