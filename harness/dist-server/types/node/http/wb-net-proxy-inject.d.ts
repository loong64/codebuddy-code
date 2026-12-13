/**
 * CLI 宿主侧"init 读配置 → 注入 wb-net"helper。
 *
 * wb-net 对**用户配置零感知**（不读 settings.json / env，只消费
 * `configureProxy()` 推入的中立 ProxySettings）——本文件是 CLI 装配层
 * （wb-net-cli-fetch）的配置读取责任：解析 env 与 settings.json
 * （VSCode 兼容字段 http.proxy / http.proxySupport / http.noProxy，
 * 语义同 core L1-L2），经 `configureProxy()` 推入。一次性、无缓存；
 * 手动改配置文件 → 重启生效。
 *
 * 解析优先级（语义对齐 core L1-L2）：
 *   env（HTTPS_PROXY/HTTP_PROXY）> settings.json（http.proxy / proxySupport）
 *   > 无以上来源 → **{mode:'system'}**（wb-net 自治链：PAC → OS 系统代理
 *   探测 → 直连——体验对齐旧 L0-L4）。
 *
 * OS 探测不在此处（wb-net system 档的内建能力，per-request 缓存消费；
 * 装配层一次性探测会把"跟随系统"退化成"启动快照"）。
 */
import type { ProxySettings } from '../../workspace/wb-net/lib/index.js';
export interface WbNetProxyInjectOptions {
    /** 代理 env（缺省 process.env；测试注入用）。 */
    readonly env?: NodeJS.ProcessEnv;
    /**
     * settings.json 路径（缺省不读文件；`http.proxy` 的读取门控
     * `CODEBUDDY_DISABLE_PROXY_CONFIG_FILE` 沿用 core 语义）。
     */
    readonly settingsPath?: string;
}
/**
 * 解析宿主环境为 wb-net 代理设置（env > settings.json > none 标记 > system）。
 * 无以上来源时返回 **{mode:'system'}**——wb-net 自治链（PAC → OS 探测 →
 * 直连）接管，语义对齐旧 core L0-L4。返回值直接喂 `configureProxy()`。
 */
export declare function resolveWbNetProxySettings(options?: WbNetProxyInjectOptions): Promise<ProxySettings>;
