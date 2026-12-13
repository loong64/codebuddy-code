/**
 * Wake Detector — 防 idle sleep + 系统唤醒检测
 *
 * 两个职责：
 * 1. 防 idle sleep：平台感知，使用各 OS 原生工具阻止系统自动休眠
 *    - macOS: caffeinate -i -w <pid>（系统自带）
 *    - Linux: systemd-inhibit（如可用）
 *    - Windows: SetThreadExecutionState（仅保持系统运行，允许熄屏）
 *
 * 2. 唤醒检测：定时器跳跃法（Timer Skew Detection），全平台通用
 *    每 15 秒检查 Date.now() 与上次检查的差值，超过阈值则判定系统曾休眠。
 */
import { Subject } from 'rxjs';
import { type IWakeDetector } from './daemon-protocol.js';
export declare class WakeDetectorImpl implements IWakeDetector {
    private readonly logger;
    private readonly settingsManager?;
    readonly onWake: Subject<{
        sleepDurationMs: number;
    }>;
    private timer;
    private lastCheck;
    private inhibitorProcess;
    private settingsListener?;
    private settingsRevision;
    private inhibitorEnabled;
    start(): void;
    stop(): void;
    private refreshSleepPreference;
    private startSleepInhibitor;
    /**
     * macOS: caffeinate -i -w <pid>
     * -i: prevent idle sleep
     * -w <pid>: wait for process to exit (auto-release)
     */
    private startMacOSInhibitor;
    /**
     * Linux: systemd-inhibit --what=idle --who=codebuddy --why="Daemon running" --mode=block sleep infinity
     * Wraps `sleep infinity` with an idle-sleep inhibition lock.
     * Only works on systemd-based distributions.
     */
    private startLinuxInhibitor;
    /** powercfg /requestsoverride 会忽略电源请求，并不防休眠；线程级请求随进程退出释放。 */
    private startWindowsInhibitor;
    private stopSleepInhibitor;
}
