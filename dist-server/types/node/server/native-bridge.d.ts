/**
 * 反向桥落地：把 celljs token 接到 Effect 原生实例上，且保证每个原生实现
 * 在容器里只有一个实例。
 *
 * 双注册的来源：原生层接管的实现文件仍可能被组合根静态值引（桶 `export *`、
 * hub 模式本就留在闭包内），其 `@Component` 照常入 celljs 队列。celljs 对
 * `@Component(A, B)` 的装配是 `bind(类自身).to(类)` + A/B 作为解析「类自身」
 * 的别名。旧桥只处理 token：单 token 的 rebind 覆盖了 A，但别名 B（典型
 * ApplicationLifecycle）仍经类自身构造出第二个 celljs 实例；家族 token 的
 * add 更是直接在 celljs 成员之外再追加一员——Hook/EventProcessor/
 * AgentInputItemProcessor 每次分发都跑两遍。
 *
 * 收口：类自身已被 celljs 绑定时，把类自身 rebind 到原生实例——celljs 的
 * 全部别名随之解析到同一个原生单例；对应的 add 条目跳过（别名已经贡献了
 * 这一员，再加就是重复）。类自身未绑定（出闭包、装饰器未求值）时维持原
 * 语义：add=加法 bind，rebind=isBound 判别 bind/rebind。
 */
export interface NativeBridgeEntry {
    token: unknown;
    program: unknown;
    mode: 'rebind' | 'add';
}
export interface NativeBridgeContainer {
    isBound(id: unknown): boolean;
    bind<T>(id: unknown): {
        toDynamicValue(fn: () => T): {
            inSingletonScope(): void;
        };
    };
    rebind<T>(id: unknown): {
        toDynamicValue(fn: () => T): {
            inSingletonScope(): void;
        };
    };
}
export interface NativeBridgeReport {
    /** 类自身被改接到原生实例的实现类名。 */
    reboundClasses: string[];
    /** 因 celljs 别名已贡献该成员而跳过的 add 条目（`类名→token`）。 */
    skippedAdds: string[];
}
export declare function applyNativeBridge(c: NativeBridgeContainer, bridge: ReadonlyArray<NativeBridgeEntry>, run: (program: unknown) => unknown): NativeBridgeReport;
