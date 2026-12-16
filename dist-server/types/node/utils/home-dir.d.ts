/**
 * CLI 用户级数据目录的唯一解析实现，由 {@link PathUtils.getHomeDir} 委托调用。
 * 本模块只允许轻量依赖：安全审计日志等需在独立子进程中直接加载的模块也依赖它，
 * 引入 path-utils 的依赖链会导致这类子进程加载失败。
 */
export declare function resolveCliHomeDir(): string;
/**
 * 环境变量优先的用户数据目录，用于历史调用点里的
 * `process.env.CODEBUDDY_CONFIG_DIR || join(homedir(), '.codebuddy')`。
 *
 * 与 {@link resolveCliHomeDir} 的区别只有优先级：宿主注入的 `CODEBUDDY_CONFIG_DIR`
 * 永远最优先（这些目录多由宿主进程创建并共享），未设置时落官方 profile 默认。
 */
export declare function resolveUserConfigDir(): string;
