/** The rules a turn runs under; preparation admits exactly this pair. */
export interface SandboxPolicy {
    sandbox?: unknown;
    permissionMode?: string;
}
/** apply: 全量同步；keep: 沿用已下发规则；retain-grants: 只刷新持久规则，保留 Turn 临时授权。 */
export type SandboxTurnAdmission = 'apply' | 'keep' | 'retain-grants';
interface ComponentOptions<T> {
    initialize?: (instance: T) => void;
    dispose?: (instance: T) => void | Promise<void>;
    disposalOrder?: number;
    isBusy?: (instance: T) => boolean;
}
/** Mutable sandbox components belong to one execution owner, including IPC callbacks. */
export declare class SandboxExecution {
    private readonly instances;
    private readonly finalizers;
    private closing?;
    private closed;
    private disposing;
    private readonly busyChecks;
    private readonly tasks;
    private policy;
    /** 已由 Center 确认下发的规则；只有同步成功才推进。 */
    private appliedPolicy;
    /** 已准入、等待同步结果的规则；同步失败或延期时不会成为基线。 */
    private pendingPolicy;
    get sandboxEnabled(): boolean | undefined;
    get uid(): string | undefined;
    configure(policy: {
        enabled?: boolean;
        uid?: string;
    }): void;
    trackTask(id: string, active: boolean): void;
    isBusy(): boolean;
    /**
     * 轮次准备的规则准入。后台任务存活期间：规则未变则沿用上一轮已下发的规则与授权（'keep'）；
     * 规则变了不拒绝这一轮，按「刷新持久规则、保留 Turn 临时授权」应用（'retain-grants'），
     * 与权限模式点击、设置热刷新走同一条同步语义，后台任务的授权不被清掉。
     * 基线不在这里推进：调用方在规则同步确认 applied 后调用 {@link confirmPolicy}。
     */
    admitTurnPolicy(policy: SandboxPolicy): SandboxTurnAdmission;
    /**
     * 非轮次入口（文件回退）的准入：不忙才登记待确认的规则并返回 true；后台任务存活期间返回 false，
     * 调用方沿用上一轮的结果，既不抛错也不改基线。
     */
    admitPolicy(policy: SandboxPolicy): boolean;
    /** 规则同步已被 Center 确认（applied）：把最近准入的规则记为已生效基线。 */
    confirmPolicy(): void;
    run<A>(body: () => A): A;
    /** Request cancellation stays with this maintenance call, never on the shared execution instance. */
    runMaintenance<A>(signal: AbortSignal | undefined, body: () => A): A;
    bind<A extends unknown[], B>(fn: (...args: A) => B): (...args: A) => B;
    get<T extends object>(key: object, create: () => T, options: ComponentOptions<T>): T;
    close(): Promise<void>;
}
/** The current maintenance request's lifetime, consumed by the existing Center IPC client. */
export declare function currentSandboxRequestSignal(): AbortSignal | undefined;
export declare function currentSandboxExecution(): SandboxExecution | undefined;
export declare function setSandboxUnavailablePolicy(policy: 'fail' | 'local' | undefined): void;
/**
 * A server turn whose sandbox cannot start fails, so the session never runs
 * outside the sandbox it asked for, unless the Host chose local execution as
 * the CLI does. The CLI itself never enters a scope and never fails closed.
 */
export declare function sandboxFailsClosed(): boolean;
/**
 * A stable DI reference, with one freshly constructed instance per execution.
 * Dependencies are injected by the usual Layer; no mutable instance is copied.
 * Callback arguments are bound to the owner, so shared event emitters cannot
 * move a reverse RPC or disconnect notification into another session's scope.
 */
export declare function sandboxComponent<T extends object>(create: () => T, deferInitialize: (body: () => void) => void, options?: ComponentOptions<T>): T;
export {};
