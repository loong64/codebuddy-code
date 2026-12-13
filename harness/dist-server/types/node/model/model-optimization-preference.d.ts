import type { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { type AbTestService } from '../../workspace/product/lib/common/index.js';
import type { SettingsManager } from '../settings/settings-protocol';
export interface ModelOptimizationPreferenceDeps {
    settingsManager: SettingsManager;
    authenticationManager: AuthenticationManager;
    abTestService?: AbTestService;
}
/**
 * 「帮助优化模型」的最终开关，即 `X-Private-Data` 的取值依据（开 → 'false'，关 → 'true'）。
 * 与 Desktop 设置页同口径：企业策略强制关闭时恒关；否则用户显式选择优先；
 * 未设置时企业版默认关闭，其余账号采用当前客户端的产品默认值。
 * 模型请求与 miora-media 等平台请求共用，保证同一用户在各出口上报一致。
 */
export declare function resolveModelOptimizationPreference(deps: ModelOptimizationPreferenceDeps): Promise<boolean>;
