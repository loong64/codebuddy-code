/**
 * CWD 服务实现
 *
 * 独立的 CWD 工具模块，实现三层 fallback 链：
 * AsyncLocalStorage → 全局状态 → process.cwd()
 *
 * 对齐 Claude Code 实现特点：
 * - Store 是纯 string（CWD 路径），不是复杂对象
 * - 独立模块，不与 Session 系统耦合，有自己的 AsyncLocalStorage 实例
 * - 仅 1 个实例，专用于 CWD 隔离
 * - 单点注入：仅在 Agent Tool 的 call() 方法中调用 runWithCwd(cwd, callback)
 * - 透明消费：所有工具通过 getCwd() 获取 CWD，回退到 process.cwd()
 */
import { type Observable } from 'rxjs';
import type { ICwdService } from './worktree-protocol.js';
export declare class CwdServiceImpl implements ICwdService {
    /**
     * AsyncLocalStorage 用于子代理 CWD 隔离
     * Store 类型是纯字符串，保持简单
     */
    private readonly asyncLocalStorage;
    /**
     * 全局 CWD 状态 + 响应式变更源（单一真源）。
     *
     * 既是「主 Agent 全局 cwd」的存储（`cwdSubject.value`），又是变更广播源：
     * 种子值为 null（沿用旧 globalCwdState 的初始语义——未显式设值时 getCwd()
     * 实时回退 process.cwd()，不被启动快照钉死），之后每次 setCwdState() 改变
     * cwd 时推送新值。订阅方（如 ConfigWatchService）据此在 cwd 变化后重新绑定。
     *
     * 注意：这里**只**反映「主 Agent 全局 cwd」的变化，不反映 runWithCwd() 的
     * 子代理 AsyncLocalStorage 临时切换——后者是 per-async 隔离的瞬态上下文，
     * 不应触发进程级的 watcher 重绑。
     *
     * 不再单独保留 `globalCwdState` 字段：它与 `cwdSubject.value` 是同一份状态，
     * 两份容易不一致。生产代码里 `process.chdir()` 始终与 `setCwdState()` 成对
     * 调用（见 worktree-session.ts），因此「裸 chdir 不过 setCwdState」的情形不
     * 存在，用 subject 当唯一真源是安全的。
     */
    /**
     * 全局 CWD 状态（主 Agent 切换目录时更新）。
     *
     * 种子值为 null（沿用旧 globalCwdState 的初始语义——未显式设值时 getCwd()
     * 实时回退 process.cwd()，不被启动快照钉死）。
     */
    private globalCwdState;
    /**
     * cwd 变更广播源（**只**承载「需要通知订阅方」的变更信号，不作为状态存储）。
     *
     * 设计要点（向前兼容）：
     * - `setCwdState` 默认 **不** 广播（`notify=false`），保持旧行为——worktree /
     *   sandbox 等历史调用方在容器 init 前/同期切目录，订阅方（ConfigWatchService）
     *   首轮 setup 自然会读到切换后的 cwd，无需变更通知，之前也从不依赖它。
     * - 仅预热（prewarm）场景在 chdir 之后显式 `setCwdState(cwd, true)` 广播，
     *   驱动订阅方重绑 watcher + 失效已基于临时 cwd 固化的 project 级缓存。
     *
     * 种子取 process.cwd()，使订阅瞬间能拿到当前 cwd（BehaviorSubject 语义）。
     * 注意：只反映「主 Agent 全局 cwd」，不反映 runWithCwd() 的子代理临时切换。
     */
    private readonly cwdSubject;
    /**
     * 对外的 cwd 变更流：
     * - `map(() => this.getCwd())`：取值统一收口到 getCwd()，订阅方拿到的永远是
     *   解析后的真实 cwd，无需各自处理 null；
     * - `distinctUntilChanged()`：只有解析后的值真正变化才推送，避免无谓重绑。
     *
     * BehaviorSubject 语义保留：订阅瞬间即收到「当前 cwd」种子值。
     *
     * ⚠️ 触发时机（强调）—— 本流**只在以下两种情形**推送，其余一概静默：
     *   1. 【订阅瞬间】种子值：任何 subscribe() 当下立即收到一次「当前 cwd」
     *      （BehaviorSubject 语义），用于订阅方的首轮初始化。
     *   2. 【主动广播】`setCwdState(cwd, true)`（notify=true）且 cwd **确实变化**：
     *      仅预热（prewarm）activate 后的 chdir 走这条路径显式广播。
     *
     *   不会触发的情形（务必注意，避免误以为「切了目录就会收到」）：
     *   - `setCwdState(cwd)` 省略 notify 或传 false（默认）—— worktree / sandbox
     *     等历史调用方都是这种，静默不推；
     *   - `setCwdState` 传入的 cwd 与当前相同（被 `changed` 判定拦掉）；
     *   - `runWithCwd()` 的子代理 AsyncLocalStorage 临时切换 —— per-async 瞬态，
     *     不经 cwdSubject，永不广播；
     *   - 裸 `process.chdir()` 而不调 `setCwdState` —— 生产代码不存在这种用法
     *     （chdir 始终与 setCwdState 成对），但若有人这么写则收不到通知。
     */
    readonly onDidChangeCwd: Observable<string>;
    /**
     * 设置全局 CWD 状态
     * 主 Agent 切换目录时调用（与 process.chdir() 配合使用）。
     *
     * @param cwd 新的工作目录
     * @param notify 是否通过 onDidChangeCwd 广播变更。**默认 false（向前兼容）**：
     *   worktree / sandbox 等历史场景之前就不依赖变更监听，保持静默；仅预热场景
     *   在 chdir 后传 `true`，触发订阅方重绑 watcher + 失效 project 级缓存。
     */
    setCwdState(cwd: string, notify?: boolean): void;
    /**
     * 在指定 CWD 下运行（子代理使用）
     * 单点注入：仅在 Agent Tool 的 call() 方法中调用
     *
     * 使用 AsyncLocalStorage.run() 创建隔离的异步上下文，
     * 在该上下文内的所有 getCwd() 调用都会返回指定的 cwd
     */
    runWithCwd<T>(cwd: string, callback: () => Promise<T>): Promise<T>;
    /** runWithCwd 作用域内的目录；不在作用域内时为 undefined，不回退全局状态。 */
    getScopedCwd(): string | undefined;
    /**
     * 获取当前 CWD
     * 优先级：AsyncLocalStorage → 全局状态（globalCwdState）→ process.cwd()
     *
     * 三层 fallback 链说明：
     * 1. AsyncLocalStorage - 子代理上下文，最高优先级
     * 2. globalCwdState - 主 Agent 通过 setCwdState() 设置的值（种子为 null）
     * 3. process.cwd() - 未设值时的最终 fallback（实时读取，不被启动快照钉死）
     */
    getCwd(): string;
}
