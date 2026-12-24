/**
 * 引擎装配层 + 设置接口（全切决策：C++ 引擎唯一路径）。
 *
 * **业务代码形态**：只 import `WbNetClient`，直接 new，全程不接触设置对象：
 * ```ts
 * import { WbNetClient } from '@genie/wb-net';
 * const res = await new WbNetClient().request({ url, method: 'GET' });
 * ```
 *
 * **装配层形态**（启动一次 + 变更期；引擎路径 init 内按分发布局自动解析）：
 * ```ts
 * import { initWbNet, setPac } from '@genie/wb-net';
 * initWbNet({ pac: chromiumBridge });  // 启动装配（每进程一次）
 * setPac(chromiumBridge);              // 变更期（session ready / 桥变化）
 * ```
 *
 * 策略（代理决策/DNS 容灾/降级/探测/重试/CA/持久化）全部在引擎内闭环；
 * 本模块只做：CrashGuard 结算 → 引擎 shim 装配（configDir/pac/云控初值
 * 注入）→ 变更期接口转发（configureProxy/setPac/updateNetworkConfig/
 * fail_over 推送）+ 配置读回（getProxyConfig——引擎 SSOT 透传）。
 */
import { type CrashGuardRole } from './crash-guard.js';
import { type WbNetLogFn } from './log.js';
import type { ProxySettings } from './proxy/proxy-contract.js';
import { type WbNetNetworkEvent } from './shim-assembly.js';
/**
 * 运行指标快照（聚合在 C++ 引擎——per-host 滚动窗口，形态 = 引擎
 * snapshotMetrics JSON 的 TS 契约；desktop/daemon telemetry 消费面）。
 */
export interface WbNetShadowSnapshot {
    readonly hosts: Readonly<Record<string, {
        total: number;
        okRate: number;
        errors: Readonly<Record<string, number>>;
        /** HTTP 状态码分桶（ABI v23）：okRate 只断言"拿到响应"——4xx/5xx 是
         * "传输全绿但业务失败"的定位输入。0 = 无响应不分桶；3xx 不分桶。 */
        http2xx: number;
        http4xx: number;
        http5xx: number;
        totalMsP50: number;
        totalMsP95: number;
        starttransferMsP95: number;
        dnsMsP95: number;
        connectionReuseRate: number;
    }>>;
    /** scope 级通用计数器（ABI v31）：键 = 计数器名，值 = 非负计数。引擎新增
     * scope 级扩展字段只加键（值不限定类型），契约形态不变。现有键：
     * dnsWorkerInflight（此刻在飞的 DNS 查找线程数）、dnsWorkerPeak（引擎
     * 实例生命周期内的峰值，单调不减，重启归零）。 */
    readonly extra: Readonly<Record<string, unknown>>;
}
/**
 * 测试隔离：重置模块级一次性状态（下次 initWbNet 重新装配）。
 */
export declare function resetDefaultWbNetScopeForTests(): void;
/** initWbNet 启动参数（仅真宿主能力/开关；全部可选——缺省各自自洽降级）。 */
export interface WbNetInitOptions {
    /** PAC 反查桥（变更期可换：setPac）。缺省引擎 OS 探测自治链。 */
    readonly pac?: (url: string) => Promise<string>;
    /**
     * **wb-net 全局 configDir**（宿主环境事实）：引擎内部文件（CA bundle、
     * 降级状态快照、HttpDNS 池）统一写 `<configDir>/wbnet/` **专用子目录**
     *（{@link wbNetInternalDir}——与宿主原有配置文件物理隔离，防冲突）。
     * **缺省 `os.tmpdir()` 专用子目录**（`wbnet-<pid>`，进程级隔离不互撞；
     * wb-net 零宿主 env 感知——目录语义由宿主显式注入，需跨进程/跨重启
     * 持久化的宿主必须传入）。
     */
    readonly configDir?: string;
    /**
     * 路由表写端声明（daemon）：此后 `updateWbNetRouteTable` 自动落盘
     * （`<configDir>/wbnet-route-table.json`）。读端（main / CLI / 扩展
     * preload）不声明——daemon 是权威写端，读端热更纯内存（跨进程并发
     * 互写防护）。
     */
    readonly routeTablePersist?: boolean;
    /**
     * 通用日志出口（宿主 logger 适配；缺省 no-op 静默）。落到模块级单例
     * （src/log.ts 的 setWbNetLog）。
     */
    readonly log?: WbNetLogFn;
    /**
     * CrashGuard（wb-net 内部闭环）：init 时自动结算——连续 crash 超阈值
     * 则本函数返回 `false`（未启用，上层走旧逻辑），不装配任何组件
     * （`.node` 不加载）。
     *
     * - **缺省**：`{ role: 'daemon' }` 自动结算，上层零参数。
     * - `role: 'none'`：完全禁用 CrashGuard——不结算、不计数、不遥测，
     *   init 恒可成功（dev 逃生舱）。
     * - `role`：进程命名空间标记（值域归宿主——daemon/main/cli 是当前
     *   宿主的既有值；新进程角色零改 wb-net）。
     *
     * disable 粘性版本完全由 wb-net 内部解析（自身签名：引擎 .node 指纹）
     * ——宿主升级不该放行，wb-net 升级才重试。
     */
    readonly crashGuard?: {
        readonly role?: 'none' | CrashGuardRole;
    };
    /**
     * 引擎 `.node` 绝对路径（宿主显式注入）：wb-net JS 与引擎**不同分发目录**的
     * 形态必须传入——典型是扩展 fork（wb-net JS 内联进扩展 bundle，引擎是宿主
     * 侧唯一一份 `dist/main/wbnet-engine/`，`__dirname` 探测够不着）。缺省走
     * 分发布局 SSOT 自动解析（`defaultEngineNodePath()`——wb-net 与宿主同
     * bundle 的形态）。路径错误由 `loadWbNetEngineShim` 的 require 直接失败。
     */
    readonly engineNodePath?: string;
    /**
     * 网络状态变化事件订阅（引擎内自治感知——接口/地址集签名变化即发；
     * fire-and-forget：回调慢/丢失不影响引擎内部级联与重试）。缺省不订阅
     * （引擎内部感知照常工作）。变更期可经 `setNetworkChangedListener` 换绑。
     */
    readonly onNetworkChanged?: (event: WbNetNetworkEvent) => void;
}
/**
 * wb-net 引擎是否已成功装配（本进程就绪态）。
 *
 * 装配状态唯一真值源 = `engineShimSingleton`（initWbNet 成功 ⟺ 非空）：
 * initWbNet 成功 → true；CrashGuard 禁用 / init 失败 → false；
 * 双调 skip → true。供开关（宿主侧 isEnabled 结算）判定"基础设施可用"。
 */
export declare function isWbNetReady(): boolean;
/**
 * wb-net 内部文件专用子目录（约定 SSOT）：`<configDir>/wbnet/`。
 *
 * wb-net 的所有内部文件（CA bundle、降级状态快照、HttpDNS 池）统一落此
 * 子目录——与宿主在 configDir 下的原有配置文件物理隔离。引擎侧（C++）
 * 与本 TS 层使用同一约定。
 */
export declare function wbNetInternalDir(configDir: string): string;
/**
 * configDir 缺省落盘位置（wb-net 零宿主 env 感知）：os.tmpdir() 下
 * mkdtemp 唯一子目录（进程级隔离；tmp 清理由系统策略兜底）。
 * 纯函数（不读 env）。
 */
export declare function wbNetFallbackConfigDir(): string;
/**
 * initWbNet 返回码。上层消费面：`=== 0` 即装配成功；非 0 = 未启用
 * （走旧逻辑，上报遥测事件）。
 */
export declare const enum WbNetInitCode {
    /** 装配成功。 */
    SUCCESS = 0,
    /** 未启用：CrashGuard 熔断（.node 不加载）。触发详情经 log 通道自动打出。 */
    DISABLED = 1,
    /** 装配失败：内部异常（fail-safe 返回码，不 throw 不阻断宿主启动）。 */
    FAILED = 2
}
/**
 * 进程级启动装配（每进程一次）。
 *
 * CrashGuard 内部闭环：`crashGuard.role !== 'none'`（缺省 daemon）时自动
 * 结算——连续 crash 超阈值则返回 `DISABLED`（未启用，上层走旧逻辑）且
 * **不装配任何组件**（`.node` 不加载）。全路径零 throw：重入 → SUCCESS
 * （幂等）；装配异常 → FAILED（上层走旧逻辑）。
 */
export declare function initWbNet(options: WbNetInitOptions): WbNetInitCode;
/**
 * 代理设置：mode 三态（manual/system/none）——**纯透传引擎**（引擎是
 * proxy 配置 SSOT；`isSupportedProxyUrl` 唯一校验在引擎侧，非法
 * proxyUrl 引擎返回非 0）。决策在引擎（napi scopeConfigureProxy →
 * 四层决策链 + CA 再生）。fail-safe：失败仅 warn（旧配置保持），不阻断宿主。
 *
 * 密码合并语义（设置页编辑流——getter 永不回传密码）：manual 模式下
 * `proxyAuth.password` 缺省（undefined）= 保留现密码（只改非密码字段）；
 * 显式空串 = 清空；非空 = 覆盖。
 *
 * persist（缺省 true）：false = 仅本进程内存生效，不写 proxy-settings.db
 * 不跨进程广播——供宿主**非权威推导值**（env 残留猜出的 manual / CLI 自身
 * settings.json）使用，防 last-win 抢占 owner 宿主设置页的权威值。权威写
 * 路径（设置页 save / 带 source 标记的启动推导）保持缺省落盘。
 */
export declare function configureProxy(settings: ProxySettings, opts?: {
    persist?: boolean;
}): void;
/**
 * 当前代理配置（raw 引擎形态，同步快照）：配置读回唯一出口。
 *
 * - 读引擎 SSOT（`scopeGetProxy`——先过跨进程同步消费点，`proxy-settings.db`
 *   的外部变更最迟约 2s 间隔门后可见）；
 * - `manual` 档给出 `{ proxyUrl, username?, password?, noProxy? }`——**完整
 *   配置含密码**（读回面与写向面对等：能调本接口的上下文本就能读共享
 *   文件里的明文；展示层安全——是否回显/遮蔽——归宿主设置页）；
 * - 未配置 / 引擎不可用（init 前 / init FAILED / CrashGuard 禁用 / VITEST
 *   进程）→ `{ mode: 'system' }`（引擎缺省 = 跟随系统）。
 */
export interface WbNetProxyConfig {
    /** 当前生效模式（最近一次成功 apply；未配置 = 'system' 跟随系统）。 */
    readonly mode: 'manual' | 'system' | 'none';
    /** manual 档连接信息（仅 mode='manual' 时给出；password 非空时回传）。 */
    readonly manual?: {
        proxyUrl: string;
        username?: string;
        password?: string;
        noProxy?: string;
    };
}
export declare function getProxyConfig(): WbNetProxyConfig;
/** PAC 能力（变更期：桥可用性变化时调用——Desktop session ready / 退守）。传 undefined 清除。fail-safe：异常丢弃本次设置。 */
export declare function setPac(pac: ((url: string) => Promise<string>) | undefined): void;
/**
 * 网络状态变化事件订阅（变更期换绑；传 undefined 取消）。事件在引擎线程
 * 判定后同刻发出（fire-and-forget：回调慢/丢失不影响引擎内部级联与重试）；
 * 引擎内部感知与订阅无关——不订阅照常工作。fail-safe：异常丢弃本次设置。
 */
export declare function setNetworkChangedListener(listener: ((event: WbNetNetworkEvent) => void) | undefined): void;
/**
 * 启动灾备轮询服务（宿主装配层显式调用——**显式 opt-in**：不调用 = 零定时器
 * 零网络，"无自发后台任务"纪律保持）。
 *
 * 全切决策：三表协议（轮询/解析/版本比对/整表应用）全部内化在
 * C++ 引擎 `FailoverSyncService`（native/engine/src/failover/）——本函数
 * 只触发引擎内轮询启动（服务器表读引擎云控参数
 * `failover_request_address_list`，进程代语义：启动读一次；空表 = 整个
 * fail_over 体系不启用，零行为）。dispose 停止引擎内轮询。
 * fail-safe：启动异常静默返回空 handle。
 */
export declare function startFailOverSync(): {
    dispose(): void;
};
/**
 * 运行指标快照（聚合在 C++ 引擎内——per-host 滚动窗口，形态见
 * {@link WbNetShadowSnapshot}）。引擎线程序列化，宿主周期拉取上报
 * telemetry（daemon 报告器消费）。
 * fail-safe：引擎不可用（未装配/VITEST 受限环境）返回 undefined。
 */
export declare function getWbNetShadowSnapshot(): WbNetShadowSnapshot | undefined;
/**
 * 云控参数热更（装配层"无脑"推送点）：`productFeaturesConfig.WbNetConfig`
 * 的值原样传入——非对象（未下发）→ 不推，保持当前值；对象（含空对象）
 * = **完整快照**，解析（键归一/未知键忽略/形态预筛 {@link parseNetworkParams}）
 * 在 TS 闭环，整批经 scopeUpdateConfig 推入引擎（applyParamsOverride：
 * 批内没有的键与类型错的键都回缺省值 + H3 探测重跑）。
 * fail-safe：未推 / 异常返回 false（配置未变更）。
 */
/**
 * 释放本模块实例对引擎 scope 的持有（与 `initWbNet` 配对）。
 *
 * 进程内每个装配了 wb-net 的模块实例各计一个持有方；全部释放后 scope 立即
 * 销毁，否则仍由其余持有方使用。释放后本实例回到未装配态（各接口按未
 * 初始化语义处理），需要时重新 `initWbNet`。未装配 → 空操作。
 */
export declare function releaseWbNet(): void;
/**
 * 当前仍在共享本进程引擎 scope 的其他持有方数（进程单 scope 共享）。
 *
 * 引擎在进程内只存在一个 scope；同一进程里后装配的 wb-net 模块实例
 * （如进程内 Harness 内联的另一份副本）会复用先到的 scope。只有自己
 * 持有时为 0；每有一个后到实例完成装配则加一，每有一方 `releaseWbNet`
 * 则减一——先创建方之后查询同样能看出当前的共享情况。
 * 未装配 → 0。
 */
export declare function wbNetReuseCount(): number;
export declare function updateNetworkConfig(raw: unknown): boolean;
