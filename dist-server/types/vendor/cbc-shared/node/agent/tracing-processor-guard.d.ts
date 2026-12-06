/**
 * TracingProcessor fail-open 边界（issue #167107）。
 *
 * SDK 的 MultiTracingProcessor 会逐个 `await` 每个 processor 的回调，且没有
 * per-processor 隔离；我们的 processor 只要 reject，整轮对话就会在模型调用前
 * 失败。这里在**唯一注册口**（cbc-shared 的 addTraceProcessor / setTraceProcessors）
 * 把每个 processor 包一层：回调异常只记账，不再冒给 SDK。
 *
 * 约束：
 * - 只吞异常，不改变时序：仍然 `await` 原函数，processor 之间的顺序不变。
 * - 不是静默：注入式 reporter（默认节流 stderr），可被上层接到日志。
 * - cbc-shared 不反向依赖 agent-cli，所以用 configureTracingFaultReporter 注入。
 * - **保留实例身份**：包装体是 Proxy，不做对象字面量重建。`name`、自有字段、
 *   原型方法、`instanceof`、`constructor`、对象展开与序列化都和原实例一致；
 *   只有这样，注册口交出去的才是「同一个处理器」。
 * - **只拦生命周期回调**：其他方法（含原型上的业务方法）不绑定 `this`，
 *   SDK 从不调用它们；调用方若需要请在原实例上调用（`guarded.foo.call(processor)`），
 *   在代理上直接调用会让 `this` 变成代理，访问 `#private` 会抛错。
 * - 6 个必选回调**恒可调用**：SDK 没有任何 typeof 检查就直接
 *   `await processor.onTraceEnd(trace)`、`processor.shutdown(timeout)`，缺方法会
 *   变成 TypeError 冒进对话。原实现（对象字面量）也是这样兜的，这里保持等价。
 * - 幂等靠 WeakMap 登记，不在原实例或代理上写 Symbol 标记：代理上的写操作会
 *   转发给原实例，挂标记等于污染调用方对象。
 */
import type { TracingProcessor } from '@openai/agents';
export interface TracingProcessorFault {
    /** processor 的构造器名，匿名对象为 'anonymous'。 */
    processor: string;
    /** 出错的生命周期方法名。 */
    callback: string;
    error: unknown;
}
export type TracingFaultReporter = (fault: TracingProcessorFault) => void;
/** 由宿主注入结构化日志（可选）。未注入时回退到节流 stderr。 */
export declare function configureTracingFaultReporter(fn: TracingFaultReporter | undefined): void;
/**
 * 把一个 processor 包成「任何回调都不 reject」的版本。
 *
 * 返回的是 Proxy：除生命周期回调外所有属性、原型链、自有字段、序列化行为都
 * 按原实例语义转发，因此 `name`、`instanceof`、`constructor`、对象展开与
 * JSON.stringify 都不会因为包装而丢失。
 *
 * 幂等：同一个 processor 重复 guard 返回同一个代理。
 */
export declare function guardTracingProcessor<T extends TracingProcessor>(processor: T): T;
//# sourceMappingURL=tracing-processor-guard.d.ts.map