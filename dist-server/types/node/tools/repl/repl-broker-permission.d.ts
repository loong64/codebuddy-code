import { Session } from '../../../vendor/cbc-core/node/index.js';
import type { RunContext } from '@openai/agents';
import type { BrokerToolRiskBaseline } from '../run-tool-catalog';
import { ReplBrokerCatalog } from './repl-broker-catalog';
/** 内层调用被权限层拦下：`message` 回给 cell（模型可见），Auto 审查的说明只给用户看。 */
interface ReplPermissionDenial {
    readonly message: string;
    readonly autoReviewWarning?: string;
}
/** broker 权限审批管线；不注册为独立 DI 服务。 */
export declare class ReplBrokerPermission extends ReplBrokerCatalog {
    /**
     * 主动跑权限判定。**必须主动调**:REPL 的 toolCall 不经 AgentService,不调则
     * deny rules 与命令安全检查全被绕过(模型可在 code 里写 Bash({command:"rm -rf /"}))。
     *
     * 拦截口径分两类:
     *  - **deny**:恒拦(deny 规则 / --disallowed-tools / dontAsk 转 deny / auto 审查员 deny)。
     *  - **危险操作的 ask**:命令安全检查(CRITICAL/HIGH/unsafe 命令,`type:'toolValidation'`)
     *    与敏感文件访问(`type:'sensitiveFile'`)产出的是 `ask` 而非 `deny`。直连 Bash 会对
     *    这类 ask 弹窗让用户批准/拦下;REPL 内层同样不能静默——由 requestSecurityApproval
     *    弹嵌套审批(可交互形态),批准即放行;静默形态/UI 缺失才回错误拦下(不 abort 父
     *    REPL,模型可 r.error 改路)。若同普通 ask 一样放行,模型把 `rm -rf` / 读 SSH key
     *    包进 code 就能绕过这道安全确认(比直连更弱)。
     *
     * Auto 模式残留的 ask 必须逐动作确认，包括分类器回退与显式 ask 规则；
     * 非 Auto 的普通 ask 沿用整段 code 的授权，不对每个普通工具重复打扰。见 §4.8。
     *
     * @returns 被拒时返回错误文案；通过返回 undefined。
     */
    protected checkPermission(context: RunContext<Session>, toolName: string, params: Record<string, unknown>, callId?: string, cellSignal?: AbortSignal, autoModeAtStart?: boolean, onBaseline?: (baseline: BrokerToolRiskBaseline) => void): Promise<ReplPermissionDenial | undefined>;
    /**
     * Auto mode: an MCP call from a cell is checked like a direct one — the user's
     * rules, the annotation fast path, then the reviewer — under its
     * `mcp__<server>__<tool>` name, with the server's description and hints. A
     * check that fails blocks the call (auto mode fails closed).
     */
    private checkMcpPermissionInAutoMode;
    /**
     * 安全类 ask（命令安全检查 / 敏感文件）在 REPL 内层的处置 —— 对齐直连的"可批准"。
     *
     * 背景：直连下这类 ask 会弹审批窗（HIGH/CRITICAL 每次确认、bypass 也不例外），
     * 用户批准后才执行；REPL 内层此前没有弹窗通道，只能直接拦——`git stash drop` /
     * `git reset --hard` / 敏感文件读写等在 PTC 下完全不可执行。这里复用嵌套审批机制
     * （requestReplSecurityApproval → enqueueSandboxApproval）补上弹窗：
     *
     * - 用户批准 → 放行（返回 undefined，调用方继续执行）；
     * - 用户拒绝 / cell 取消 / 会话中止 → 拦下（不 abort 父 REPL，模型可改路）；
     * - 静默形态（print / SDK，shouldAvoidNestedUi）→ 无法弹窗，按既有安全口径拦，
     *   文案补"出路"指引（permissions.allow / 交互式会话）；
     * - UI 服务缺失或弹窗链路异常 → fail-closed 拦（与 sandbox guard 的
     *   "approval UI unavailable; denying" 同口径）。
     */
    protected requestSecurityApproval(context: RunContext<Session>, toolName: string, params: Record<string, unknown>, result: {
        message?: string;
    } | undefined, callId: string | undefined, cellSignal?: AbortSignal): Promise<string | undefined>;
    /**
     * 对齐直连：在核心权限判定为 ask 时触发 command PermissionRequest hook（与
     * tool-permission-service.ts:631 同一入口 SessionHookManager.executePermissionRequestHooks）。
     * broker 只调核心解析器 checkPermission(:107)，不经外层 needsApproval 包装，故这里补发。
     * hook 可通过 hookSpecificOutput.decision 覆盖为 allow/deny；无表态时返回 undefined，
     * 交回调用方处理：安全类与 Auto 残留 ask 走嵌套审批，非 Auto 普通 ask 沿用外层授权。
     * suggestions 首版传 undefined。
     */
    private dispatchReplPermissionRequest;
    /**
     * checkPermission 自身异常时的 fail 方向。返回 true = 拒绝（fail-closed）。
     *
     * 只有同时满足以下三条才允许放行（fail-open）——即正常路径上 deny 无从产生：
     *  1. 无任何 deny 规则（settings `permissions.deny` 各 scope + `--disallowed-tools`）；
     *  2. 非 print 模式（`shouldAvoidPermissionPrompts` 会把未 allow 的工具默认 deny）；
     *  3. 权限模式在白名单内：Default / AcceptEdits（ask 在 broker 本就不拦）、
     *     BypassPermissions / FullAccess（用户显式全放行）。DontAsk（ask→deny）、
     *     Auto（审查员可 deny）、Plan / Delegate / 未知模式一律 fail-closed。
     */
    private mustFailClosedOnPermissionError;
    /**
     * 本会话是否配置了任何 deny 规则（settings `permissions.deny` 各 scope +
     * `--disallowedTools`）。口径与 ToolPermissionService Phase 1 的
     * `allDenyRules = [...denyRules, ...disallowedTools]` 同源。
     */
    private hasAnyDenyRule;
}
export {};
