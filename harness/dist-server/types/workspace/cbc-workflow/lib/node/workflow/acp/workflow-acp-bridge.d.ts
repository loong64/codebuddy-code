/**
 * WorkflowAcpBridge —— 把 workflow 进度事件以 ACP `session_info_update` + `_meta`
 * 推到 IDE / Web UI 客户端。
 *
 * 单一职责:订阅 WorkflowProgressEmitter,转换成 ACP notification。
 * **ACP 合规硬约束**:不新增 sessionUpdate 类型;只走 session_info_update + _meta。
 *
 * 寻找接收方:从当前活跃 session 的 `meta.acpConnectionId` 取连接;无则丢弃事件。
 *
 * 与 Claude Code 行为对齐:进度可观测,不阻断 workflow 主流程。
 */
import { SessionManager } from '../../../../../../vendor/cbc-core/node/index.js';
import { Logger } from '../../../../../telemetry/lib/common/index.js';
import type { WorkflowProgressEmitter } from '../workflow-protocol.js';
export declare class WorkflowAcpBridge {
    protected readonly logger: Logger;
    protected readonly sessionManager: SessionManager;
    protected readonly emitter?: WorkflowProgressEmitter;
    private unsubscribe;
    /**
     * Bootstrap 阶段调一次 —— 订阅 emitter。多次调用幂等。
     */
    install(): void;
    dispose(): void;
    private dispatch;
    private resolveSession;
    private send;
    /**
     * 把 progress event 翻成 _meta payload。键空间用 `codebuddy.ai/workflow*`,
     * 与 ACP 合规("只走 session_info_update + _meta")一致。
     */
    private toMeta;
}
