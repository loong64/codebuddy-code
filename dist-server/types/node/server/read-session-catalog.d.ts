import type { ReadSessionCatalogOptions, SessionCatalog } from './types';
/**
 * session/new 的工作区扫描自带墙钟预算（#197456）。Host 侧通用请求墙钟是 60s，
 * 这里默认 30s，与 Grep/Glob 慢盘预算一致，并给回包留足余量。
 * 可用 env 或 options 显式覆盖。
 */
export declare const DEFAULT_SESSION_CATALOG_READ_TIMEOUT_MS = 30000;
export declare const SESSION_CATALOG_READ_TIMEOUT_ENV = "CODEBUDDY_SESSION_CATALOG_READ_TIMEOUT_MS";
/**
 * 关闭工作区能力目录读取。用于 CI 等无人值守场景：那里没有人力处理慢盘告警，
 * 让 session/new 白等到预算耗尽只会拖慢流水线，直接返回空目录更合适。
 * 代价是斜杠命令与技能列表恒为空。
 */
export declare const SESSION_CATALOG_DISABLED_ENV = "CODEBUDDY_SESSION_CATALOG_DISABLED";
export declare function catalogReadRevision(): number;
/** Includes cancelled readers whose non-interruptible native cleanup is still pending. */
export declare function hasPendingCatalogReads(): boolean;
/** Read available commands and skills without admitting a query or persisting a session. */
export declare function readSessionCatalog(options?: ReadSessionCatalogOptions): Promise<SessionCatalog>;
