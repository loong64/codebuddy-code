/**
 * Daemon Enhancements Lifecycle
 *
 * 在 daemon 模式（ENV_SESSION_KIND=daemon）下自动启动增强功能：
 * 1. WakeDetector — 防 idle sleep + 唤醒检测 → 重连所有长连接
 * 2. DaemonAutoRestart — 更新安装后空闲自动重启
 * 3. DaemonChannelAutoConnect — 自动连接已保存凭证的 channel 实例
 *
 * 生命周期:
 *   - initialize: 检测 daemon 模式 → 延迟启动各模块（等待依赖就绪）
 *   - onStop: 停止检测器和自动重启，清理订阅
 */
import { Application, ApplicationLifecycle } from '@celljs/core';
/**
 * daemon 增强只属于以 `--serve` 常驻的 daemon 进程。daemon 标记是环境变量，可能被嵌套进程
 * 继承（如 daemon 会话里执行 `codebuddy -p`）；那类一次性进程若启用增强，会预热主会话打断
 * 当前任务、抢占频道连接并因防休眠/长连接无法退出（#159533）。
 */
export declare function shouldEnableDaemonEnhancements(env?: NodeJS.ProcessEnv, argv?: readonly string[]): boolean;
export declare class DaemonEnhancementsLifecycle implements ApplicationLifecycle<Application> {
    private logger?;
    private wakeDetector?;
    private autoRestart?;
    private wakeSubscription?;
    initialize(): void;
    onStop(): Promise<void>;
    private initAsync;
    private startWakeDetector;
    private startAutoRestart;
    /**
     * Daemon 启动时主动 "无人值守地" 走一遍完整 session 创建流程，让 webhook（微信/企微/HTTP runs）
     * 一进来就能复用这个 primary session，无需等用户先打开 Web UI 创建对话。
     *
     * 关键：必须发真实的 `POST /internal/agent` 请求（body 不带 prompt），
     * 而不是直接 `sessionManager.create()`。原因：
     *   - 直接 create 只造一个对象，**不会触发** SessionMiddleware
     *   - SessionMiddleware 是注入 cliRuntimeOptions / 触发 setCurrent / 启动 hooks /
     *     初始化 ToolPermissionContext / 推送 sessionSubject 的统一入口
     *   - sessionSubject.next 触发后，ServerModeStrategy 的 take(1) 监听才会调
     *     `gatewayBridge.setPrimarySession(session)`，让后续 webhook 全部汇聚到此 session
     *
     * 等价于"daemon 自己代替无人值守的 Web UI 创建一个完整 session"。
     */
    private bootstrapPrimarySession;
    /**
     * 取网关认证组件并等它首次 setup 定型。上限超时兜底：组合里没注册认证、或 setup
     * 迟迟不来时不阻塞 daemon 启动，退化为按「未启用」组头（与改动前一致）。
     */
    private resolveGatewayAuth;
    private connectChannels;
    /**
     * 唤醒后重连所有长连接客户端。
     * 等待 3 秒让网络栈恢复，然后逐个断开并重连。
     */
    private reconnectAllChannels;
}
