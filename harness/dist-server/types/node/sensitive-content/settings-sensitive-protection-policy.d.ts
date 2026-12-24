import { type SessionManager as SessionManagerInterface } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { type SettingsManager as SettingsManagerInterface } from '../settings/settings-protocol';
import { type SensitiveProtectionPolicy as SensitiveProtectionPolicyInterface, type WbdlpSwitchStateReader as WbdlpSwitchStateReaderInterface } from './sensitive-content-protocol';
export declare class SettingsSensitiveProtectionPolicy implements SensitiveProtectionPolicyInterface {
    protected readonly settingsManager: SettingsManagerInterface;
    protected readonly sessionManager: SessionManagerInterface;
    protected readonly wbdlpSwitchStateReader?: WbdlpSwitchStateReaderInterface;
    protected readonly logger?: Logger;
    private lastFullAccessSkipLogAtMs;
    isEnabled(request?: {
        sessionId?: string;
        signal?: AbortSignal;
    }): Promise<boolean>;
    /**
     * 按 sessionId 解析会话实例（contextual → active subject → 持久化，三处一致的口径）。
     * 解析失败（无 sessionId / 查询异常）返回 undefined：调用方按各自语义兜底，
     * 不得因查找失败静默改变保护策略（isFullAccessSession 视作非 fullAccess）。
     */
    private resolveSession;
    private isFullAccess;
}
