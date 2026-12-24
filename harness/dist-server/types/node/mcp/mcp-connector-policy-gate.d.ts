import type { EnterpriseCustomConnectorPolicyService } from '../../workspace/enterprise-policy/lib/common/index.js';
import { McpScope } from './mcp-protocol';
/**
 * 企业「自定义连接器」策略禁止时不加载的文件系统作用域（issue #199076）。
 * 这几个作用域来自用户/项目/工作区的本地配置文件；PLUGIN 由插件提供、
 * DYNAMIC/INTERNAL/SDK 是运行时注入，均不受该策略影响。
 */
export declare const CONNECTOR_POLICY_BLOCKED_SCOPES: ReadonlySet<McpScope>;
/** 门控只依赖策略服务的同步读与内容变化通知，便于单测直接注入真实或 mock 实现。 */
export type McpConnectorPolicySource = Pick<EnterpriseCustomConnectorPolicyService, 'getCachedSnapshot' | 'onSnapshotChanged'>;
/**
 * MCP 加载侧的企业自定义连接器策略门控。
 *
 * 职责：把策略服务的同步快照折叠成 `blocked` 布尔值，供 `McpConfigManager` 在读路径上
 * 同步判定；`blocked` 翻转时回调 `onBlockedChanged`，由 manager 负责失效缓存并通知订阅方。
 *
 * 订阅 `onSnapshotChanged` 而非 `onChanged`：failMode='closed' 时，盘上旧值 / 失败兜底被
 * 收紧为 fail-closed，后台拿到 remote 后缓存 `allowed` 可能前后都为 true，`onChanged`
 * 不会触发，门控会一直滞留在拦截态；`onSnapshotChanged` 在 source 变化时也会通知。
 */
export declare class McpConnectorPolicyGate {
    private readonly policy;
    private readonly onBlockedChanged;
    private blocked;
    private evaluating;
    private reevaluateRequested;
    private unsubscribe?;
    constructor(policy: McpConnectorPolicySource, onBlockedChanged: () => void);
    /** 订阅策略内容变化并立即按当前同步快照初始化；重复调用无副作用。 */
    start(): void;
    dispose(): void;
    /** 同步、无副作用：读路径只读内存状态，绝不触发 HTTP 或清缓存。 */
    isBlocked(scope: McpScope): boolean;
    private evaluate;
}
