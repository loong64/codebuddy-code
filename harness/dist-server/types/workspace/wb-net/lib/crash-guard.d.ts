/**
 * wb-net CrashGuard。
 *
 * 定位：**启动黑暗窗口兜底**——进程反复起不来、云控配置拉不到时，
 * 本地磁盘熔断是唯一自救。活过存活窗口（30s）即视为"云控可达"：
 * 防护责任移交云端开关（`WbNetBatches` 下发可关闭 wb-net），本地计数
 * 清零——此后即使 crash 也由云控处置，不再累计。
 * 纯 node:fs，零网络、不 import executor。每个会加载 `.node` 的进程在
 * wb-net 初始化（`initWbNet` / CLI gate）时结算一次。
 * 每进程单角色（宿主形态由 spawn 拓扑决定），磁盘账本按角色命名隔离。
 *
 * 计数语义：
 * - 时间窗：仅 5 分钟内的启动早期死亡累计；超窗作废、重新从 1 计——
 *   长间隔强杀/断电等自然出窗，不触发熔断。
 * - 间隔下限：`< 1s` 不累计（防同秒重复记账/时钟抖动）。
 * - 阈值：连续 2 次死亡 → 触发熔断（disable 无破坏性——仅回退旧网络栈，
 *   无需更高阈值的谨慎确认）。
 * - 触发后：写本角色 disable + 计数清零重计。
 * - 时钟回拨：`now <= lastStartAt` 按新账本处理。
 * - 清零路径：存活定时器 / 触发 / 显式 force reset / **exit 钩子**。
 *   首次有效结算时注册 `process.on('exit')`（只清自己这一代）：正常退出
 *   （process.exit / 事件循环排空 / SIGTERM 优雅退出）清本代计数——
 *   **短命但正常的进程（CLI 单命令、扩展 host、grandchild 脚本）不再被
 *   误计入"启动早期死亡"**；native segfault / SIGKILL 不跑钩子，计数
 *   留给下一轮累计。多实例各自退出各自清（账本已是新一代时本代清零
 *   作废，不抹别人的计数）。
 * - 跨进程：账本的读-改-写包在 `<count>.lock` 里。锁文件靠 mtime 判定是否
 *   残留：临界区只有几次同步小文件读写（毫秒级），锁存在超过 5 秒即视为
 *   持有者已死，直接抢走（崩溃不会把账本永久锁死）。抢锁用 rename 把残留锁
 *   搬到唯一临时名再删：rename 原子且只作用于当时路径上的那个文件，多个
 *   进程同时认定残留时只有一个成功，不会互删对方刚建的新锁（unlink 做不到
 *   这点）。不按 pid 判活——pid
 *   会被系统回收分给别的进程，那样残留锁会被误判成"仍被持有"而白等到超时。
 *   拿不到锁等 2 秒后仍继续写（fail-open，不挡住启动）。释放时校验锁内
 *   令牌：只删自己创建的锁，持有超时被抢后不误删新持有者的锁。
 *   Rust 侧用同一把锁、同一规则。
 *
 * disable 恢复路径：disable 落盘持久，恢复靠 wb-net 自身签名变化
 * （{@link resolveWbNetSignature}——wb-net 升级才重试，防永久
 * 禁用）。
 *
 * 同一进程同一角色只结算一次（结算幂等，第二次直接返回首次结果）。
 */
/**
 * 结算角色：**进程命名空间标记**——账本/disable/日志文件按它命名隔离。
 *
 * 值域归宿主（进程拓扑是宿主的事实，wb-net 不枚举——新增进程角色零改
 * wb-net）。**文件名安全由调用方保证**（见 {@link CrashGuardOptions.role}
 * 的参数注释）；跨进程唯一性由宿主各接线点约定 + 仓库级唯一性 spec 兜底。
 */
export type CrashGuardRole = string;
export interface CrashGuardOptions {
    /**
     * 结算角色（进程命名空间标记，账本/disable 文件按它命名）。
     * **调用方保证文件名安全**：小写字母开头，仅小写字母/数字/连字符，
     * ≤ 32 字符（入口做小写归一，拼错大小写并入同一账本）——不做校验，
     * 传路径穿越/垃圾值会直接进入文件名。
     */
    readonly role: CrashGuardRole;
    /**
     * 结算目录（宿主装配层显式注入——wb-net 生产代码零 env 直读）。
     * 空值 fail-open：返回 `undefined`、不写账本、不 latch session。
     */
    readonly configDir: string;
    /** 引擎 .node 完整文件路径（initWbNet 按分发布局解析后直传）——
     * disable 粘性签名按实际将加载的产物计算（与 shim 装配同源）。 */
    readonly engineNodePath: string;
    readonly now?: () => number;
    /**
     * 存活窗口时长（毫秒）。缺省 30s。单测注入短/长值控制清零时机。
     */
    readonly survivalTimeoutMs?: number;
}
export interface CrashGuardResult {
    /** 本次启动不得加载该角色的 wb-net。 */
    readonly disabled: boolean;
    /** 本次启动刚写了 disable 文件（遥测 `crash_guard_triggered`）。 */
    readonly triggered: boolean;
    readonly count: number;
    readonly role: CrashGuardRole;
    readonly version: string;
}
/**
 * 启动结算（幂等——本进程只结算一次，重复调用返回首次结果）。
 * 每进程单角色：二次调用传了不同 role 也复用首次结果——误传不会开
 * 第二份账本污染磁盘。
 *
 * 首次有效结算注册 `process.on('exit')`：正常退出（process.exit /
 * 事件循环排空 / SIGTERM 优雅退出）清本代计数——短命但正常的进程
 * 不再被误计入"启动早期死亡"（#3）；native segfault / SIGKILL 不跑
 * 钩子，计数留给下一轮累计。
 *
 * configDir 空值时 fail-open：返回 `undefined`，
 * 不写账本、不 latch session——后续调用传有效 configDir 时正常结算。
 */
export declare function initCrashGuard(options: CrashGuardOptions): CrashGuardResult | undefined;
/**
 * 显式清零（本代）。生产常规路径不调用——exit 钩子已覆盖；保留为
 * 测试与多实例退出（进程不退但本代结束时）的清零通道。
 */
export declare function markCrashGuardCleanExit(): void;
/** 单测隔离：清内存状态（不删磁盘文件，调用方用临时目录）。 */
export declare function resetCrashGuardForTests(): void;
