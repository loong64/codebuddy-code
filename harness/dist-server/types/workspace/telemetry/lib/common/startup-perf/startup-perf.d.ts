/**
 * [startup-perf] 统一埋点工具
 *
 * 目标：把"用户切换 workspace → chat 面板首屏展示"这条启动链路上的关键节点
 * 以统一、可 grep、时间戳对齐的格式打到各进程的日志里，便于：
 *   - 事后分析 ExtHost crash / 卡顿定位到具体阶段
 *   - 跨进程（main / exthost / webview）拼凑完整时间轴
 *   - 量化 P0/P1 类优化的效果
 *
 * 日志格式（单行，便于 grep）：
 *   [startup-perf] scope=<main|exthost|webview> phase=<name> event=<begin|end|mark> durationMs=<n|-> [k=v ...]
 *
 * 使用示例：
 *   const perf = StartupPerf.scope('exthost');
 *   perf.begin('conversation:restore', { conv: 'b28c4c55' });
 *   await doWork();
 *   perf.end('conversation:restore', { versions: 314 });
 *
 *   perf.mark('webview:ready');
 *
 * 设计要点：
 * - 纯静态 / 纯函数式 API，不依赖 DI，避免在 webview / 主进程等轻量环境里引入 @celljs/core
 * - 默认走 `console.log`：Electron main、Node exthost、浏览器 webview 都会把 console 落到各自日志文件
 * - 支持注入自定义 sink（譬如接 cell 的 Logger.info，使用业务 logger 的时间戳/等级格式）
 * - 不抛异常：埋点 bug 绝不能影响业务代码
 */
export type StartupPerfScope = 'main' | 'exthost' | 'webview' | string;
export type StartupPerfEvent = 'begin' | 'end' | 'mark';
/**
 * 日志 sink：接收已格式化好的日志字符串。默认 console.log。
 */
export type StartupPerfSink = (line: string) => void;
/**
 * 附加的结构化键值对（只接受 string/number/boolean/undefined，值中不能含空格/等号以便 grep）。
 */
export type StartupPerfExtras = Record<string, string | number | boolean | undefined | null>;
/**
 * 允许运行期替换 sink（比如 exthost 侧把日志转到 Cell Logger.info，保证落到同一个日志文件）。
 * 调用方通常在启动最早期调用一次即可。
 */
export declare function setStartupPerfSink(sink: StartupPerfSink | undefined): void;
/**
 * 获取当前 sink（测试 / 临时重定向用）。
 */
export declare function getStartupPerfSink(): StartupPerfSink;
/**
 * 底层 API（函数式，推荐业务代码用 StartupPerf.scope(...) 绑定后的实例调用）。
 */
export declare function perfBegin(scope: StartupPerfScope, phase: string, extras?: StartupPerfExtras): void;
export declare function perfEnd(scope: StartupPerfScope, phase: string, extras?: StartupPerfExtras): number | undefined;
export declare function perfMark(scope: StartupPerfScope, phase: string, extras?: StartupPerfExtras): void;
/**
 * Promise 包装：自动 begin/end，异常也会打 end。
 */
export declare function perfMeasure<T>(scope: StartupPerfScope, phase: string, fn: () => Promise<T> | T, extras?: StartupPerfExtras): Promise<T>;
/**
 * 绑定 scope 的便捷实例，常用于一个进程内重复使用。
 */
export interface ScopedStartupPerf {
    readonly scope: StartupPerfScope;
    begin(phase: string, extras?: StartupPerfExtras): void;
    end(phase: string, extras?: StartupPerfExtras): number | undefined;
    mark(phase: string, extras?: StartupPerfExtras): void;
    measure<T>(phase: string, fn: () => Promise<T> | T, extras?: StartupPerfExtras): Promise<T>;
}
declare function makeScoped(scope: StartupPerfScope): ScopedStartupPerf;
/**
 * 命名空间：
 *   StartupPerf.begin / end / mark / measure
 *   StartupPerf.scope('exthost') -> 绑定 scope 的实例
 *   StartupPerf.setSink(fn) -> 替换日志 sink
 */
export declare const StartupPerf: {
    begin: typeof perfBegin;
    end: typeof perfEnd;
    mark: typeof perfMark;
    measure: typeof perfMeasure;
    scope: typeof makeScoped;
    setSink: typeof setStartupPerfSink;
    getSink: typeof getStartupPerfSink;
    /**
     * 清空所有未完成的 timer（测试用，业务代码不要调用）。
     */
    _resetForTest(): void;
};
export {};
