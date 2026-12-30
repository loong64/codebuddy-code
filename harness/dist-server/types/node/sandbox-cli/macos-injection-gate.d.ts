import { type AbTestService } from '../../workspace/product/lib/common/index.js';
/** Server 的 lifecycle 是跨会话共享的 DI 代理。按真实 execution 隔离判定，独立 CLI 才使用 lifecycle。 */
export declare function macosInjectionSessionCache(lifecycle: object): Map<string, boolean>;
export declare function assertMacosVfsInjection(enabled: boolean): void;
export declare const ENV_KEY_MACOS_INJECTION_SANDBOX = "CODEBUDDY_MACOS_INJECTION_SANDBOX";
export declare const ENV_KEY_TSBX_MACOS_BACKEND = "TSBX_MACOS_BACKEND";
/**
 * 读取本地环境变量对 macOS 注入沙箱的显式覆盖：
 * - `CODEBUDDY_MACOS_INJECTION_SANDBOX=1|true` → 强开
 * - `CODEBUDDY_MACOS_INJECTION_SANDBOX=0|false` → 强关
 * - 未设 `CODEBUDDY_MACOS_INJECTION_SANDBOX` 且 `TSBX_MACOS_BACKEND=injected` → 强开（对齐上游开发变量）
 * - 其余 → `undefined`（交由远端灰度或会话缓存决定）
 */
export declare function readMacosInjectionEnvOverride(env?: NodeJS.ProcessEnv): boolean | undefined;
/**
 * 解析当前会话是否启用 macOS 注入沙箱（仅在 macOS 且 `MacOSSandboxInterception === true` 时开启）：
 * 1. 非 darwin 恒为 false；
 * 2. 环境变量显式覆盖优先；
 * 3. 同 sessionId 命中缓存直接返回，确保同一会话及审批重跑期间不中途切换后端；
 * 4. 查询 AbTestService (`ProductFeature.MacOSSandboxInterception`，默认 false) 并缓存结果。
 */
export declare function resolveSessionMacosInjection(options: {
    sessionId: string;
    abTestService?: AbTestService;
    sessionCache?: Map<string, boolean>;
    platform?: NodeJS.Platform;
    env?: NodeJS.ProcessEnv;
    logger?: {
        warn?(message: string): void;
    };
}): Promise<boolean>;
/**
 * 同步读取 Broker 执行上下文的 macOS 注入开关（供命令构建与 RunExecutable 请求消费）：
 * - 无 Broker 执行上下文或非 darwin 时恒为 false（注入后端缺 Broker env 会拒绝启动）；
 * - `brokerContext.macosInjection` 已显式指定时直接采用；
 * - 否则依次回退环境变量覆盖、会话缓存、默认 false。
 */
export declare function isBrokerMacosInjectionEnabled(brokerContext: {
    readonly macosInjection?: boolean;
} | undefined, sessionId?: string, sessionCache?: ReadonlyMap<string, boolean>, platform?: NodeJS.Platform, env?: NodeJS.ProcessEnv): boolean;
