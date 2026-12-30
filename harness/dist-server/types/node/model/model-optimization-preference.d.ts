import type { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { type AbTestService } from '../../workspace/product/lib/common/index.js';
import type { SettingsManager } from '../settings/settings-protocol';
export interface ModelOptimizationPreferenceDeps {
    settingsManager: SettingsManager;
    authenticationManager: AuthenticationManager;
    abTestService?: AbTestService;
    /** 运行时策略由宿主传给驻留会话，独立 CLI 无此策略时保留 USER 配置。 */
    session?: object;
}
/**
 * 「帮助优化模型」的最终开关，即 `X-Private-Data` 的取值依据（开 → 'false'，关 → 'true'）。
 *
 * 优先级：
 * 1. 专享版 / 私有化（产品形态 ForceModelOptimizationOff）恒关，不发云请求；
 * 2. 托管会话消费宿主注入的运行时策略（daemon 唯一同步），不读取 WorkBuddy 文件；
 * 3. 独立 CLI 无宿主策略时才沿用 USER 配置与产品默认。
 * 所有请求侧计算都不发网络，拉取 / 迁移由 daemon 负责。
 * 模型请求与 miora-media 等平台请求共用，保证同一用户在各出口上报一致。
 */
export declare function resolveModelOptimizationPreference(deps: ModelOptimizationPreferenceDeps): Promise<boolean>;
