import type { SandboxCliLifecycleRuntimeImpl } from './sandbox-cli-lifecycle-runtime.js';
export type SandboxStartupType = 'bootstrap' | 'restart';
export interface SandboxSessionReadyContext {
    sessionId: string;
    generation: number;
    reason: SandboxStartupType;
}
export type SandboxSessionReadyCallback = (context: SandboxSessionReadyContext) => Promise<void>;
/** Recovery owns runtime sequencing; the host supplies startup and product effects. */
export declare abstract class SandboxLifecycleRecovery<Options extends {
    sessionId: string;
    deadlineMs?: number;
}> {
    private static readonly ENSURE_READY_HARD_TIMEOUT_MS;
    private static readonly SESSION_READY_CALLBACK_TIMEOUT_MS;
    /**
     * Ping 超时后仍判定存活的"近期入站"窗口。
     *
     * Ping 的计时器和它的响应跑在同一条 JS 事件循环上：主线程被模型流、
     * 子 agent 或大输出打满时，timer 与响应会一起晚到，单次超时并不代表
     * 进程死亡（#204524：同一秒并发两次 Ping，一次 2.8s 成功、一次 5s
     * 超时；日志里还有 7.3s 才收到 "I am alive." 的成功响应）。窗口内收到
     * 过任何报文即视为瞬时拥塞，本轮不重启。
     */
    private static readonly RECENT_INBOUND_GRACE_MS;
    protected _startupStage: string;
    protected getStartedAtMs(): number | undefined;
    /**
     * 当前启动轮次序号。传给 runtime.openSession 的 isCurrent 用它判断"本次启动
     * 是否已在过程中被更新一轮取代"——过期轮次必须停止 connect/OpenSession，
     * 不能把 generation 多加一次（#204524）。
     */
    protected getEnsureReadySerial(): number;
    protected _ensureReadyPromise: Promise<void> | undefined;
    protected _lastReadyError: Error | undefined;
    protected _restartPromise: Promise<void> | undefined;
    /**
     * restart 期间"transport 已就绪、策略/备份同步仍在进行"的屏障。
     *
     * 与 _ensureReadyPromise 分开：启动 deadline 只该罩 spawn/connect/OpenSession，
     * 而 restart 的 sessionReady 回调（规则 + 备份同步）可能远慢于它。waitReady()
     * 组合两者，保证不检查规则就绪的消费方（MCP transport、审批执行）在 restart
     * 期间不会提前拿到 ready。
     */
    private _restartPolicySyncPromise;
    /**
     * 启动轮次序号：每次 ensureReady 自增。晚到成功的超时收尾用它判断
     * "是否已被更新一轮启动取代"，避免把同一代健康进程当孤儿拆掉。
     */
    private _ensureReadySerial;
    private _ensureAlivePromise;
    /** 本轮 restart 的轮次号；_ownsRestartReadiness 用它判断归属。 */
    private _restartSerial;
    protected _openedSessionId: string | undefined;
    protected _bootstrapOptions: Options | undefined;
    protected _readyGeneration: number;
    protected _isRestarting: boolean;
    private readonly _sessionReadyCallbacks;
    protected abstract readonly logger: {
        info?(message: string): void;
        warn?(message: string): void;
        error?(message: string): void;
    };
    protected abstract _getRuntime(): SandboxCliLifecycleRuntimeImpl;
    protected abstract _startAndConnect(): Promise<void>;
    protected abstract onStartupBegin(): void;
    protected abstract onStartupSuccess(type: SandboxStartupType, startedAt: number): void;
    protected abstract onStartupFailure(error: unknown, timedOut: boolean, type: SandboxStartupType, startedAt: number): void;
    protected abstract onPingFailure(error: unknown): void;
    protected abstract onRestartFailure(error: unknown): void;
    ensureReady(options: Options): Promise<void>;
    waitReady(): Promise<void>;
    ensureAlive(): Promise<void>;
    private _ensureAliveOnce;
    getOpenedSessionId(): string | undefined;
    getReadyGeneration(): number;
    stop(): Promise<void>;
    onSessionReady(callback: SandboxSessionReadyCallback): () => void;
    protected _fireSessionReadyCallbacks(reason: SandboxSessionReadyContext['reason']): Promise<void>;
    /**
     * 超时后的 best-effort 收尾。
     *
     * 三种结局：
     * 1. 已有更新一轮启动（serial 变化）→ 本轮的进程确实成了孤儿，拆掉。
     * 2. 底层晚到成功、且仍是当前代 → **收养**，不拆：OpenSession 已成功说明进程
     *    健康，把它当孤儿关掉等于用一次慢启动重复惩罚整轮会话（#204524）。
     *    restart 的迟到成功还要先补完 sessionReady 回调（规则/备份同步），
     *    失败则回到拆分——宁可空表不交付，也不让命令裸奔进沙箱。
     * 3. 底层失败 → 拆掉半成品状态。
     */
    private _cleanupAfterTimeout;
    /**
     * 晚到重启的策略同步失败：进程本身健康（OpenSession 已成功），但规则没下发成功，
     * 不能当 ready 交付。清掉就绪 promise 并留下错误，让后续 waitReady 继续失败，
     * 直到下一次 restart 把规则同步做完——否则下一次 ensureAlive 的 Ping 是通的，
     * 不会再触发重启，规则同步永远没有第二次机会。
     */
    private _withholdReady;
    /**
     * 本轮 restart 是否仍持有当前就绪 promise。
     *
     * `_restart` 自己会先把字段置空再 ensureReady，随后由 ensureReady 安装本轮的
     * promise；因此"字段有值且 serial 仍是本轮"即代表本轮拥有它。被取代时 serial
     * 已前进，字段要么被新一轮换成自己的 promise、要么被 stop() 清空——两种都不能写。
     */
    private _ownsRestartReadiness;
    /** 收养分支安装的租约：transport + 屏障 + 各自的结算句柄，归属一律按对象身份判定。 */
    private _adoptionLease;
    /**
     * 安放收养期间的 transport 与 policy 屏障。
     *
     * 超时分支已把 _ensureReadyPromise 清掉，waitReady 在 transport 为空时会直接
     * reject，根本看不到 policy 屏障。这里先放一条未完成的 transport，让同步期间的
     * waitReady 有东西可等：收养成功 resolve、失败 reject。
     *
     * 结算句柄随租约返回，不放进实例字段——字段会被后续收养/重启覆盖，按字段取
     * 句柄会结算错对象。
     */
    private _beginAdoption;
    /**
     * 收养成功结算。
     *
     * 只有 `_ensureReadyPromise` 仍指向本轮的 transport 时才写回 ready：
     * stop() 不推进 serial，字段可能已被清空；新一轮 ensureReady 也可能已换上
     * 自己的 promise。两种情况都必须 reject 本轮 transport（挂在上面的 waitReady
     * 应失败），并且不能清 _lastReadyError、不能写回 options，否则下一轮
     * ensureAlive 会用旧 options 把刚停掉的沙箱再拉起来。
     */
    private _settleAdoption;
    private _rejectAdoption;
    /** 屏障语义只是"同步已结束"，只能 resolve；清字段时按身份判定归属。 */
    private _releaseAdoptionBarrier;
    private _tearDownInflight;
    private _restart;
}
