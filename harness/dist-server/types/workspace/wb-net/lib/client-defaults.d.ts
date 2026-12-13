/**
 * 引擎 shim 单例（内部机制——wb-net 自治装配）。
 *
 * 全切决策：C++ 引擎是唯一执行路径——
 * - `assembleEngineShim`：**initWbNet 专属装配入口**（严格契约：未 init 的
 *   进程不装配引擎——init 同步装配，失败 throw 且不缓存）。
 * - `getLoadedEngineShim`：已装配 shim 只读访问（未装配 undefined——各接口
 *   的未初始化分支消费；WbNetClient 经它做请求前的装配检查）。
 * - `resolveWbNetSignature`：引擎产物指纹（crash-guard 粘性禁用的恢复判据）。
 * 纯配置消费形态（云控 / 代理设置）不触发引擎面。
 *
 * 测试注入无独立槽：vi.mock('./client-defaults') 拦截 getLoadedEngineShim
 * 即可（或 vi.mock shim-assembly 的 loadWbNetEngineShim 注入假引擎）。
 * CA/观测槽保留为导出面兼容（引擎自管 CA/观测——写入即存，不进请求路径）。
 */
import { type WbNetEngineShim } from './shim-assembly.js';
/** 分发布局：引擎产物子目录名（stage-engine.mjs 组装目标，与 .node 同目录
 * 还有 libwbnet.{dylib|so|dll} 动态库——换引擎二进制 = 本目录整组替换）。
 * （wbnet-engine-key.txt 溯源标记仅存在于构建期 out/lib，不随 stage 分发。） */
export declare const WBNET_ENGINE_DIR_NAME = "wbnet-engine";
/** 分发布局：引擎 napi 入口文件名。 */
export declare const WBNET_ENGINE_NODE_FILENAME = "wbnet_napi.node";
/**
 * 分发布局引擎路径构造：传入 bundle 输出目录，返回 `wbnet_napi.node`
 * 完整文件路径。纯函数——只拼 wb-net 自有产物约定（目录名 + 文件名），
 * 不读 env、不探测文件系统。
 */
export declare function resolveDistributedEngineNodePath(bundleDir: string): string;
/**
 * initWbNet 缺省引擎路径：wb-net 与宿主同 bundle（desktop dist/main/、
 * agent-cli cli/dist/ 等——rspack/vite 把 @genie/wb-net 打进宿主 bundle），
 * 本模块运行时 `__dirname` 即宿主 bundle 输出目录，直接按分发布局解析。
 */
export declare function defaultEngineNodePath(): string;
/** 引擎装配启动参数（initWbNet 直传——一次性消化，无 pending 槽）。 */
export interface EngineStartupOptions {
    configDir?: string;
    pac?: (url: string) => Promise<string>;
    /** 引擎 .node 完整文件路径（initWbNet 按分发布局解析后直传——参数链
     * 完整可见；路径错误由 loadWbNetEngineShim 的 require 直接失败）。 */
    engineNodePath: string;
}
/**
 * 引擎 shim 装配（**initWbNet 专属**——严格契约：未 init 的进程不装配）。
 * 幂等（已装配直接返回）；加载失败 throw 且不缓存（VITEST 守卫在
 * loadWbNetEngineShim 内——deep-path mock 注入假引擎时连带替换，见其注释）。
 *
 * 引擎 .node 路径：内部按分发布局 SSOT 自动解析（{@link defaultEngineNodePath}
 * ——本模块 __dirname 即 bundle 输出目录）。路径错误由 loadWbNetEngineShim
 * 的 require 直接失败（MODULE_NOT_FOUND 携带完整路径）。
 */
export declare function assembleEngineShim(options: EngineStartupOptions): WbNetEngineShim;
/**
 * 已装配引擎 shim（未装配 undefined——严格契约：只有 initWbNet 成功后非空）。
 */
export declare function getLoadedEngineShim(): WbNetEngineShim | undefined;
/** 测试隔离：清装配槽位（resetDefaultWbNetScopeForTests 调用）。 */
export declare function resetEngineShimForTests(): void;
/**
 * wb-net 自身签名（native 模块身份标识）：引擎 `wbnet_napi.node` 与同目录
 * `libwbnet` 动态库**两份内容一起 sha256 前 16 hex**（对齐 Rust 侧
 * `agent-rs/cli` `engine_signature` 语义）。
 * 纯 fs 读取（不加载 `.node`——crash-guard 结算恰在加载失败场景，签名必须
 * 离线可算）。
 *
 * **两份一起哈希**：实际加载的引擎产物组 = .node 桥 + libwbnet 库——崩溃
 * 可能在任意一份里。只哈希 .node 会在"库变了桥没变"时签名不变 → sticky
 * disable 永不重试；反过来只哈希库会把洞对调。两份任一字节变 → 签名变
 * → disable 解除重试，盖住整组。libwbnet 缺失（旧布局/测试替身）时只按
 * .node 计算——正常分发两份恒在同一目录（stage-engine 整组替换）。
 *
 * **禁 size+mtime 形态**：mtime 在"每次启动重 stage/重建运行时
 * 副本"的形态下 ≈ 拷贝时刻，同一版本产物每次启动签名都变 → checkDisable
 * 恒判"版本已升级"删 disable 重试 → sticky 禁用永久失效（崩溃循环里熔断
 * 最多活到下一次进程启动）。内容哈希与形态无关：只要字节相同签名恒定；
 * 副本与源字节一致（包括 stat 命中运行时副本的场景）→ 签名稳定。
 *
 * wb-net 升级（换引擎二进制——.node 或 libwbnet 任一）→ 字节变 → 签名变；
 * 宿主升级而 wb-net 未变 → 签名不变。`engineNodePath` 与 shim 装配同源
 * （initWbNet 按分发布局解析同一路径推入）。
 * 解析失败返回固定常量（`'wbnet-unknown'`）——签名粘性恒定，消费方不因此
 * 静默失效。
 */
export declare function resolveWbNetSignature(engineNodePath: string): string;
