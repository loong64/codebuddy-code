/**
 * CLI `globalThis.fetch` 切到 wb-net（`WBNET_CLI=1`，装配门）。
 *
 * **路由判定**：env 批次布尔只是"本进程装配/加载引擎"的
 * 门；per-request 走不走 wb-net 由**路由表**决定（`<configDir>/
 * wbnet-route-table.json`，daemon 写端落盘、CLI 启动读——进程代快照）：
 * `shouldRoute(url) = 表.enabled ∧ 正则命中`。空表/未下发 = 全走旧逻辑。
 *
 * 安装失败（.node 缺失、包未打进运行时）返回 false，调用方继续走旧 FetchProxy。
 * 开关关闭时本模块不会被调用，executor 动态 import 不发生。
 *
 * CA 能力完全内化于 wb-net（src/ca/）：本进程只传 rootDir 落盘位置，不注入
 * CA 路径/刷新实现（旧链路共享 system-ca-bundle.pem 的 NODE_EXTRA_CA_CERTS
 * 语义由旧链路自身维护，与本模块无关）。
 *
 * loopback 排除：对本机回环目标的请求（ACP / extension host 等本地通信）直通
 * 原生 fetch——wb-net 接管 loopback 无决策收益（无代理 / 无容灾语义），只会把
 * 本地连接拒绝等瞬态归因成 WBNET 错误噪音（进程启动瞬间即出现成串
 * 127.0.0.1 WBNET_UNKNOWN_ERROR）。
 */
import { ProductManager } from '../../workspace/product/lib/common/index.js';
/**
 * loopback 请求判定（`@genie/wb-net/utils` 的 `isLoopbackUrl` 组合面——
 * safeHostname + 宽口径 hostname 谓词，单一所有者）。URL 解析失败不判定为
 * loopback——维持 wb-net 现有行为（由 wb-net 按自身语义处理）。
 */
export declare function isLoopbackFetchRequest(input: RequestInfo | URL): boolean;
/**
 * axios wb-net adapter 专用入口：请求直接交给引擎，不查路由表，也不回退原生 fetch。
 *
 * adapter 挂上时旧栈的 httpsAgent 已被卸掉：这里若回退原生 fetch，这次请求
 * 既不走 wb-net 也不走旧代理链。所以引擎不可用时置粘性降级并原样抛出，由
 * adapter 翻成网络错误；之后的新请求经请求拦截器回到旧栈。
 *
 * `beforeRedirect` 跟随循环的后续跳也经此发出：旧栈跟随重定向全程用同一个
 * 代理 agent，`redirect:'follow'` 的各跳也全在引擎内完成；后续跳若按路由表
 * 直通原生 fetch，同样会离开两条栈。
 */
export declare function fetchViaCliWbNetEngine(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
/**
 * URL 是否路由到 wb-net（wb-net routing 组合谓词委托：回环排除 +
 * 表命中，表 = 进程级默认 store——install 读盘推入）。未推表（install
 * 未跑/失败，即开关没启用）空表恒 false；axios 拦截器 per-request 消费：
 * 命中才挂 wb-net adapter / 跳过旧代理注入，未命中走旧逻辑。
 */
export declare function shouldRouteCliWbNetUrl(url: string): boolean;
/**
 * 订阅本进程 ProductManager 的云控网络参数（启动评估一次 + onDidChange 跟随；
 * 与 daemon / main 的 bindWbNetNetworkParams 同款胶水——CLI 不 import
 * workbuddy-server）。CLI 的产品配置来自宿主传下的产品快照
 * （ACC_PRODUCT_CONFIG_V3 / ACC_PRODUCT_CONFIG_PATH），快照轮转时自动跟上。
 * 未下发 `WbNetConfig` 时仍推一批：探测地址用产品 endpoint 兜底（引擎缺键
 * 回缺省，本进程无参数文件可依赖）。
 */
export declare function bindCliWbNetNetworkParams(productManager?: ProductManager): {
    dispose(): void;
};
/** wb-net fetch 是否已接管本进程 globalThis.fetch（install 成功后 true）。 */
export declare function isCliWbNetFetchInstalled(): boolean;
/** 引擎已粘性降级到原生 fetch。降级后 axios 应回到旧栈，不能继续挂 wb-net adapter。 */
export declare function isCliWbNetEngineDegraded(): boolean;
export declare function installCliWbNetFetch(logger?: {
    warn?: (message: string) => void;
    info?: (message: string) => void;
}): Promise<boolean>;
