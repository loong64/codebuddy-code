/**
 * WorkflowMemoryProbe —— 给 workflow 子系统加内存遥测,定位 OOM 根因。
 *
 * 策略:
 *   - 订阅 `WorkflowProgressEmitter`,在 phase / agent 边界采一次 `process.memoryUsage()`
 *   - 每 30s 也采一次(即使没事件;长跑卡住时也有数据)
 *   - 通过 logger.info 输出一行结构化 log,后期可 grep `[WorkflowMemProbe]`
 *
 * 单一职责:**只观测**,不修任何业务逻辑。完成 OOM 定位后可以删掉。
 *
 * 已知开销:
 *   - 每 30s 一次 setInterval + 每个事件一次 logger 调用 → 微不足道
 *   - 不持有 record 引用,event 处理完就丢
 *
 * Bootstrap:`@Component(ApplicationLifecycle)` 自动 onStart 装载;dispose 在 onStop。
 */
import { Application, ApplicationLifecycle } from '@celljs/core';
import { Logger } from '../../../../../telemetry/lib/common/index.js';
import { type WorkflowProgressEmitter } from '../workflow-protocol.js';
interface MemSample {
    rssMB: number;
    heapUsedMB: number;
    heapTotalMB: number;
    externalMB: number;
    arrayBuffersMB: number;
}
/**
 * V8 已知的**原生**(非 JS 堆)内存量,用于给 RSS 归因。
 *
 * 动机:线上出现过 RSS 涨到 10.8GB,而 heap / external / arrayBuffers 全程平稳
 * (~1GB / 190MB / 138MB)的案例——{@link MemSample} 的 5 个字段全部"看不见"这 8GB,
 * 日志只能证明"不是 JS 堆",无法进一步区分是 V8 自身的 malloc 还是第三方原生模块
 * (node-pty / iconv 等)。补采这两项后可直接做减法:
 *
 *   rss - (heapTotal + external + malloced) ≈ V8 完全不知情的原生占用
 *
 * 差值小 → 归因 V8 原生分配;差值大 → 归因第三方原生库或分配器未归还。
 */
interface NativeMemSample {
    mallocedMB: number;
    peakMallocedMB: number;
    heapLimitMB: number;
}
export declare class WorkflowMemoryProbe implements ApplicationLifecycle<Application> {
    protected readonly logger: Logger;
    protected readonly emitter?: WorkflowProgressEmitter;
    private unsubscribe;
    private tickTimer;
    /** install 幂等哨兵(与 emitter 订阅解耦:即使无 emitter 也算已安装,避免重复起 timer)。 */
    private installed;
    /** 最近一次事件携带的 runId,定时采样时附带,方便 grep */
    private lastRunId;
    /** 近堆上限快照进程内只写一次的节流开关（避免濒临 OOM 时反复写 GB 级快照二次爆内存）。 */
    private nearLimitSnapshotTaken;
    private readonly sampleCpuPercent;
    /** RSS 背离告警进程内只告一次的节流开关（背离通常持续存在，反复 warn 只会刷屏）。 */
    private rssDivergenceWarned;
    /**
     * "JS 侧解释不了的常驻内存"告警阈值（MB）。见 maybeWarnRssDivergence 的取值理由。
     */
    private static readonly RSS_DIVERGENCE_WARN_MB;
    onStart(): Promise<void>;
    onStop(): Promise<void>;
    install(): void;
    dispose(): void;
    private handleEvent;
    private tick;
    /**
     * RSS 与 JS 侧账目背离告警。
     *
     * 背景:{@link maybeSnapshotNearHeapLimit} 只看 `heapUsed / heap_size_limit`。线上
     * 出现过 RSS 10.8GB 而 heap 全程 ~1GB / external 190MB 的案例——堆水位完全健康,
     * 现有告警**一条都不会触发**,用户侧只看到机器被吃满,日志里没有任何异常标记。
     *
     * 这里补的是那个盲区:当 `rss - (heapTotal + external)` 这部分"JS 侧解释不了的常驻
     * 内存"越过绝对阈值时,warn 一次(进程内只告一次,不刷屏)。它**不做任何自愈动作**
     * ——不 kill、不 GC、不改行为,只把"异常在哪一侧"钉在日志里,避免下次排查再从零猜。
     *
     * 阈值取 2GB:正常长会话该差值在数百 MB 量级(原生模块 + 分配器缓存),2GB 已明确
     * 越出正常范围,又足够高不会在普通大仓场景误报。
     */
    protected maybeWarnRssDivergence(mem: MemSample): void;
    /**
     * 近堆上限自愈快照。
     *
     * 背景:硬 OOM(`FatalProcessOutOfMemory`)由 V8 直接终止进程,绕过所有 JS 异常
     * 处理——`process.ts` 的 `[ProcessExit]` 诊断(#59635)也捕获不到,崩后不留任何取证
     * (本次 `/goal` 长跑 OOM 就是零现场,根因只能靠日志硬猜)。
     *
     * 开启后:每次 30s tick 检查 `heapUsed / heap_size_limit`,越过高水位时主动写一份
     * heap snapshot 到 `~/.codebuddy/diagnostics/`,进程内只写一次(节流),供 OOM 后用
     * Chrome DevTools → Memory → Load 分析对象保留树。
     *
     * **默认关闭**:快照文件≈当时 heapUsed 的 1.5 倍(GB 级堆会写出数 GB 文件、且同步阻塞
     * 主线程数秒),不适合常开。仅在排查 OOM 时通过 env `CODEBUDDY_CODE_HEAP_SNAPSHOT_NEAR_LIMIT_PCT`
     * 显式开启:`on`/`true`/`1` 按默认 85% 水位;`0.9` 或 `90` 自定义水位;`0`/`off`/未设 关闭。
     *
     * 为什么用轮询而不是 node 内建的 `v8.setHeapSnapshotNearHeapLimit(1)` /
     * `--heapsnapshot-near-heap-limit`:后者(实测)只能写到进程 CWD、无法指定目录
     * (会污染用户仓库),且在 ~98% 真上限才触发,那时再写 GB 级快照本身可能二次 OOM。
     */
    protected maybeSnapshotNearHeapLimit(): void;
    /** Visible-for-testing seam:当前 heapUsed(字节)。 */
    protected readHeapUsed(): number;
    /** Visible-for-testing seam:V8 堆上限(字节);拿不到时返回 0(视为关闭)。 */
    protected readHeapLimit(): number;
    /**
     * 解析近上限阈值 env `CODEBUDDY_CODE_HEAP_SNAPSHOT_NEAR_LIMIT_PCT`。**默认关闭**(快照文件 GB 级,
     * 只在排查 OOM 时显式开启)。
     *
     * - 未设 / 空 / `0` / `false` / `off` / `no` → undefined(关闭)
     * - `on` / `true` / `yes` / `1` → 按默认水位 0.85 开启
     * - (0, 1) 的小数 → 该小数作为水位(如 0.9)
     * - (1, 100] 的数 → 当百分比(如 90 → 0.9)
     * - 其它非法值 → undefined(关闭,不因垃圾值误开)
     */
    static resolveNearLimitPct(raw: string | undefined): number | undefined;
    /** heapUsed 是否越过 `heapLimit × pct` 高水位。limit<=0 时恒 false(拿不到上限不误报)。 */
    static isOverHeapWatermark(heapUsed: number, heapLimit: number, pct: number): boolean;
    /**
     * Visible-for-testing:把 process.memoryUsage() 转成 MB,方便阅读。
     */
    static sampleMemory(): MemSample;
    /**
     * Visible-for-testing:采集 V8 已知的原生内存量(见 {@link NativeMemSample})。
     *
     * 拿不到 v8 统计时返回 undefined —— 调用方据此**省略**这几个字段,不打 0,
     * 避免"0MB"被误读成"真的没有原生分配"。
     */
    static sampleNativeMemory(): NativeMemSample | undefined;
    /**
     * Visible-for-testing:格式化日志。结构化 + 易 grep。
     */
    private log;
    /**
     * 写一份 heap snapshot 到 ~/.codebuddy/diagnostics/<YYYY-MM-DD>/<label>-<ts>.heapsnapshot。
     *
     * 目录按日期分层(与 ~/.codebuddy/logs/<date>/ 一致),便于按天归档 / 清理。
     *
     * 两个触发点共用:
     *   - workflow 结束(需 `CBC_HEAP_SNAPSHOT_ON_WORKFLOW_END=1`,label=`wf-<runId8>`)
     *   - 近堆上限自愈(`maybeSnapshotNearHeapLimit`,label=`oom-nearlimit-<pid>`)
     *
     * 注意:writeHeapSnapshot 是同步写,在 GB 级 heap 上会阻塞主线程数百 ms。
     * 失败时只记 warn,不影响调用方流程。
     */
    protected writeHeapSnapshot(label: string): void;
    /** 本地日期目录名 `YYYY-MM-DD`(与 ~/.codebuddy/logs 的按天分层一致)。 */
    static dateDir(d?: Date): string;
}
export {};
