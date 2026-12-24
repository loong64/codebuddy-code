import { Session } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { SettingsManager } from '../settings/settings-protocol';
import { ProgressState } from '../utils/osc-protocol-utils';
import { ProgressSyncService } from './notification-protocol';
/**
 * 进度与状态同步服务实现
 *
 * 负责将会话进度与运行状态同步到终端：
 * - 进度协议：OSC 9;4 或 OSC 99（Windows Terminal / iTerm2 / Ghostty / Kitty）
 * - 程序状态协议：OSC 7501（Rex / Ghostty 侧边栏 working / blocked / done / error / idle / clear）
 */
export declare class ProgressSyncServiceImpl implements ProgressSyncService {
    protected readonly logger: Logger;
    protected readonly settingsManager: SettingsManager;
    private subscriptions;
    private sessionStates;
    private lastWrittenStatusKey?;
    private pendingStarts;
    private nextGeneration;
    private lastProgressUpdate;
    private readonly PROGRESS_UPDATE_INTERVAL;
    private currentProgressState?;
    start(session: Session): Promise<void>;
    stop(sessionId: string): void;
    updateProgress(state: ProgressState, percentage?: number): void;
    private applyProgress;
    clearProgress(): void;
    private hasOtherActiveProgress;
    private updateStatus;
    private writeOsc;
}
