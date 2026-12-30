/** JSON 值类型，对应 Rust 侧的 `serde_json::Value`。 */
export type JsonValue = string | number | boolean | null | JsonValue[] | {
    [key: string]: JsonValue;
};
export declare const SANDBOX_COMMANDS: {
    readonly PING: 'Ping';
    readonly OPEN_SESSION: 'OpenSession';
    readonly CLOSE_SESSION: 'CloseSession';
    readonly DELETE_SESSION: 'DeleteSession';
    readonly RUN_EXECUTABLE: 'RunExecutable';
    readonly GET_STATISTICS: 'GetStatistics';
    readonly REPORT_BLOCK_CHOICE: 'ReportBlockChoice';
    readonly PROCESS_WRITE: 'ProcessWrite';
    readonly PROCESS_SEND_KEY: 'ProcessSendKey';
    readonly PROCESS_RESIZE: 'ProcessResize';
    readonly PROCESS_KILL: 'ProcessKill';
    readonly PROCESS_IS_ALIVE: 'ProcessIsAlive';
    readonly PROCESS_READ_OUTPUT: 'ProcessReadOutput';
    readonly ATTACH_SESSION: 'AttachSession';
    readonly GET_INFO: 'GetInfo';
    readonly PROCESS_OUTPUT: 'ProcessOutput';
    readonly PROCESS_EXIT: 'ProcessExit';
    readonly REPORT_EVENT: 'ReportEvent';
    readonly RECORD_STATISTICS: 'RecordStatistics';
    readonly APPEND_USER_CHOICE: 'AppendUserChoice';
};
export type IpcCommandNameValue = (typeof SANDBOX_COMMANDS)[keyof typeof SANDBOX_COMMANDS];
/** 管理器级命令（宿主 → SandboxManager） */
export type ManagerCommand = 'Ping' | 'OpenSession' | 'CloseSession' | 'DeleteSession' | 'GetInfo';
/** 会话级命令（宿主 → 会话 Handler） */
export type SessionCommand = 'RunExecutable' | 'GetStatistics' | 'ReportBlockChoice' | 'ProcessWrite' | 'ProcessSendKey' | 'ProcessResize' | 'ProcessKill' | 'ProcessIsAlive' | 'ProcessReadOutput' | 'AttachSession';
/** 反向命令与事件（SandboxManager → 宿主） */
export type ReverseCommand = 'ProcessOutput' | 'ProcessExit' | 'ReportEvent';
/** 所有合法的对外 IPC 命令（不含 Rust 内部调度命令）。 */
export type SandboxCommand = ManagerCommand | SessionCommand | ReverseCommand;
export type ExecutionMode = 'sandbox' | 'sandbox_bypass';
export type DecisionDomain = 'file' | 'network' | 'cmd';
export type DecisionReason = 'rule_missing' | 'rule' | 'http_intercept' | 'forbidden_program' | 'dangerous_url' | 'sensitive_info' | 'ipc_fail' | 'network_strict';
export type RuleCategory = 'temp' | 'global' | 'session' | 'auto_grant' | 'enterprise' | 'token';
export type RuleAction = 'allow' | 'deny' | 'ask';
export type DecisionOperation = 'read' | 'write' | 'delete' | 'rename' | 'execute' | 'connect' | 'dns_resolve' | 'sendto';
export type DecisionRecordSource = 'center_rule' | 'syslog_deny' | 'cli_synthesized';
export type CipherRuleSource = 'user' | 'preset' | 'enterprise';
export type ApprovalDecision = 'deny' | 'allow_plaintext' | 'allow_cipher';
/**
 * IPC 消息格式，用于 SandboxManager 与宿主之间的 NDJSON 通信。
 *
 * 请求消息必须包含 command，响应消息必须包含 success。
 * 通过 success 字段是否存在来区分请求与响应。
 */
export interface IpcMessage {
    sessionId: string;
    messageId: string;
    command: string;
    data?: JsonValue;
    success?: boolean;
    error?: string;
    noReply?: boolean;
    /**
     * 结构化错误码（仅失败响应、且错误源带码时携带）：宿主按码判定错误类别，error 文案仅供展示。
     * 取值见 sandbox-core types.rs 的 ERR_* 常量（如 -2010 = center 规则快照不可用）；旧宿主忽略此字段。
     */
    errorCode?: number;
}
/**
 * runExecutable 请求 data。
 *
 * Clone：ExecuteParams（executor/types.rs）派生 Clone 需要——Linux 裸命令名
 * resolve 按档位分支对 request 就地改写 executable（值语义）。**derive 必须经
 * 本注解由 codegen 产出**：手改生成产物 protocol.rs 会在下次构建被覆盖
 * （CI 已实际翻车一次）。
 */
export interface RunExecutableRequest {
    executable: string;
    args: string[];
    displayCommand?: string;
    env?: Record<string, string>;
    cwdDir: string;
    timeoutMs?: number;
    executionMode: ExecutionMode;
    stdoutMode?: 'sync' | 'pty' | 'pipe';
    cols?: number;
    rows?: number;
    pathOverride?: string;
    stdinMode?: 'null' | 'pipe';
    sandboxExtensionClasses?: string[];
    killProcessTree?: boolean;
    tokenId?: string;
    requireTokenExecution?: boolean;
    /**
     * 单进程输出上限（防输出洪峰击穿 IPC 流式队列）。任一超限即停止读取并终止
     * 该进程树，经 ProcessExit 回报 outputTruncated=true（语义是"截断"而非"失败"）。
     * 缺省 0 = 不限制（现有调用方零变化）；两个上限独立生效，任一先到即触发。
     * 设计文档：docs/ipc-stream-queue-overflow-isolation-plan.md §S3。
     */
    maxOutputBytes?: number;
    maxOutputMessages?: number;
    /**
     * 根进程退出后继续等待尾部输出的**有界窗口**（毫秒）。仅 pipe 流式模式消费。
     *
     * 窗口从「根进程退出」起算且**不可被输出续期**，到期即发 processExit
     * （带 tailTruncated=true 表明尾部可能缺失）。缺省 = 沙箱内置默认值；
     * 传 0 = 根进程一退出立即回报，不等尾部输出。
     *
     * 背景 genie/genie#157789：此前 processExit 绑在「整条管道 EOF」上，
     * 后台孙进程继承 stdout/stderr 时命令早已退出却要白等 5s+（持续输出时无上界）。
     *
     * 字段号 20（不是 19）：19 已用于上方 `require_token_execution`，此处曾误写为
     * 19 造成同 message 内字段号重复。wire 是 NDJSON，字段号仅作文档用途，
     * 修正编号不改变任何线上格式。
     */
    pipeExitTailDrainMs?: number;
    /**
     * 本次进程启动是否走 macOS 注入后端（tsbx-macos）；仅 macOS 生效，其他平台忽略。
     * 三态：不传 = 沿用 Center 的 session/全局 macosInjection 值（开发环境变量
     * TSBX_MACOS_BACKEND=injected 仅在不传时可强开）；true = 强制注入；
     * false = 强制不注入（行为等同未接入注入的 master 原路径，不受 Center 值与环境变量影响）。
     * true 与 executionMode=bypass 同时出现时拒绝执行。被注入进程的子孙继承注入，
     * 未注入进程的子孙也不注入。
     */
    macosInjection?: boolean;
    /**
     * token 生命周期归属（genie/genie#195425）。
     *
     * 缺省（不传）= "execution"：cli 持有 token —— manager 登记 inflight + 构造
     * TokenReleaseGuard，本次执行收尾（sync 返回 / 流式退出 / 任一早退）Drop 时
     * 自动 release_token。**一 token 一 inflight exec** 互斥生效。这是历史行为，
     * 也是「一次授权重放一条命令」的正确语义（cli 是唯一知道进程何时退出的一方）。
     *
     * 传 "caller"：调用方持有 token —— manager 仍登记 inflight / 构造 guard，
     * 仍走 fetch_profile(token) 与 prepare_execute 的 token_active 门禁，但
     * **Drop 时只摘 inflight + 清本地 profile 缓存槽，不发 release_token**。
     * 适用于「一次授权、多次文件原语」的场景（如会话 VFS 的 stat/readHeader/
     * read 分块，各自是独立 RunExecutable）：调用方必须显式 RELEASE_TOKEN，
     * 漏发由滑动 TTL(10min) + 硬上限(60min) 兜底。
     * 代价：同 token 在 caller 模式下仍受「一 token 一 inflight」约束（并发执行
     * 依旧被拒），但串行多次执行不再互删桶。
     */
    tokenLifecycle?: 'execution' | 'caller';
    /**
     * 进程常驻策略：是否允许本次执行的进程树在根进程退出后继续存活。
     *
     * "deny"（缺省）：不允许常驻——根进程一退出即终止整棵进程树。
     * "until_sandbox_exit"：允许常驻直至沙箱退出。
     * "allow"：允许常驻——CloseSession / CLI 退出不回收，只有显式 ProcessKill 才终止。
     */
    processResidentPolicy?: 'deny' | 'until_sandbox_exit' | 'allow';
    nativeDeleteAttemptId?: string;
}
/**
 * runExecutable 同步模式响应 data — 一次性返回执行结果。
 *        流式模式（pty/pipe）不走此结构，见 RunExecutableStreamResponse。
 *        decisionRecords 为 center 权威 DecisionRecord（统一决策记录，全态含
 *        action/domain/reason/matchRule）；无拦截时输出空数组。
 */
export interface RunExecutableResponse {
    stdout?: string;
    stderr?: string;
    exitCode?: number;
    timedOut?: boolean;
    decisionRecords: DecisionRecord[];
    /** macOS 注入审计不完整（事件文件损坏/Broker records 查询失败）；仅 true 时出现，与 ProcessExit.auditIncomplete 同语义。 */
    auditIncomplete?: boolean;
    /** 沙箱执行降级为非隔离宿主执行；仅 true 时出现，调用方应按需 fail-closed 拒绝回退。 */
    sandboxDegraded?: boolean;
}
/**
 * runExecutable 流式模式（pty/pipe）响应 data — 携带进程句柄。
 *        流式输出通过 ProcessOutput 反向事件推送，退出通过 ProcessExit 通知。
 *
 *        **顶层禁运例外（仅 Linux 预检路径）**：命令命中禁运程序时进程从未启动，
 *        响应为 success=false + errorCode=ERR_TOP_LEVEL_FORBIDDEN，data 携带
 *        decisionRecords，**不返回 processId，也不发 ProcessExit**。宿主不得按
 *        本结构解析失败响应。macOS 的禁运是 fork 后 exec 被 SBPL 拒绝（进程存在、
 *        退出码非零、照常发 ProcessExit），Windows 无顶层预检——三平台行为本就不
 *        一致，宿主需按平台分别处理。
 */
export interface RunExecutableStreamResponse {
    processId: string;
    pid: number;
}
/**
 * runExecutable 流式请求被同步拒绝时的失败响应 data（仅顶层禁运）。
 *        与 sync 路径「success=true + exitCode=-1」不同：流式模式的请求语义是
 *        "启动进程并拿句柄"，进程没起来即请求失败。
 */
export interface RunExecutableRejection {
    /** center 权威 DecisionRecord 列表（与 ProcessExit.decisionRecords 同结构）。 */
    decisionRecords: DecisionRecord[];
}
/**
 * OpenSession 请求 data — 创建一个新的沙盒会话。
 *        会话直接以 workingDir 作为源目录建立（源目录直通，无投影层）。
 *        是否启用网络代理（LocalProxy）由 Rust 内部决策：Windows 与 macOS 均
 *        固定启用内置 LocalProxy（macOS 的 NetworkExtension 透明代理已移除）；
 *        其他平台不支持代理。
 */
export interface OpenSessionRequest {
    name?: string;
    workingDir: string;
    /**
     * 会话所用的 box（box 模型，见 sandbox_center_box.proto）。不带：跟随缺省及旧入口；
     * "<id>"：使用该 box；空串 ""：不使用 box（等价 center 侧 set_box{box:""}）。
     * 代码生成对 Option<String> 无法区分 JSON null 与「不带」，所以用空串表示「不使用」，
     * 并因此禁止空串作为 box id。cli 在返回前经 sandbox.session.set_box 写入 center，
     * 写入失败则 OpenSession 整体失败。
     */
    box?: string;
}
/** OpenSession 响应 data。 */
export interface OpenSessionResponse {
    workingDir: string;
    /**
     * Linux 沙箱**不支持**说明（档位可见性）。缺省/absent = 非 Linux 或完整沙箱
     * （Full），上层无需提示；出现 = 沙箱不完备（`sandboxAvailable=false`），
     * IDE/harness 必须关闭沙箱模式。对外只有「支持 / 不支持」两态，不发五档
     * 细分标签，避免业务把残缺档理解成「有限支持」。fail-visible：不支持不再
     * 只是 sandbox 日志一条 warn。
     */
    linuxDegrade?: LinuxSandboxDegrade;
}
/** Linux 沙箱不支持说明（OpenSessionResponse.linuxDegrade）。 */
export interface LinuxSandboxDegrade {
    level: string;
    backend: string;
    kernel: string;
    reason: string;
}
/** reportBlockChoice 请求 data（宿主 → SandboxManager）。 */
export interface ReportBlockChoiceRequest {
    recordId: number;
    blockType: string;
    choice: string;
}
/** processWrite 请求 data — 向交互式进程的 stdin 写入数据。 */
export interface ProcessWriteRequest {
    processId: string;
    data: string;
    /**
     * 幂等标识（可选）。传输抖动下调用方可能重发同一批输入；服务端保留每个进程
     * 最近 4096 个已接受的 id，重复请求直接返回成功而不重复写入——否则 REPL 里
     * 会重复执行同一条命令。缺省 = 不去重（与改造前行为一致）。
     */
    writeId?: string;
}
/** processSendKey 请求 data — 发送特殊按键到交互式进程。 */
export interface ProcessSendKeyRequest {
    processId: string;
    key: string;
}
/** processResize 请求 data — 调整交互式进程的虚拟终端大小。 */
export interface ProcessResizeRequest {
    processId: string;
    cols: number;
    rows: number;
}
/** processKill 请求 data — 终止交互式进程。 */
export interface ProcessKillRequest {
    processId: string;
    signal?: string;
}
/** processIsAlive 请求 data — 查询交互式进程是否仍在运行。 */
export interface ProcessIsAliveRequest {
    processId: string;
}
/** processIsAlive 响应 data。 */
export interface ProcessIsAliveResponse {
    alive: boolean;
}
/**
 * processReadOutput 请求 data — 按序号游标回读进程输出（可续传）。
 *
 * 语义对齐 Codex exec-server 的 `process/read(afterSeq)`，便于下游复用同一套
 * 序号推导逻辑。**异步命令**（长轮询不能在 session worker 线程上等待）。
 */
export interface ProcessReadOutputRequest {
    processId: string;
    /** 已消费到的最后一个序号；返回 seq > afterSeq 的所有块。缺省 0 = 从头读。 */
    afterSeq?: number;
    /**
     * 本次最多返回的（base64 编码前）字节数。缺省 = 不截断。
     * 有值时响应 nextSeq 只推进到「最后返回块 seq + 1」，否则为真实 nextSeq。
     */
    maxBytes?: number;
    /** 长轮询等待上限（毫秒）。期间无新数据则到期返回空 chunks。clamp 到 60s。 */
    waitMs?: number;
}
/** 回读返回的输出块。 */
export interface ProcessOutputChunk {
    seq: number;
    stream?: string;
    data: string;
}
/**
 * processReadOutput 响应 data。
 *
 * **序号空间**：output 与 Exit 共用同一进程级单调序号，`Exit` 只占 1 个序号。
 * 下游推导 nextSeq 时**只能扣 1**（本仓只有一个终态 ProcessExit；Codex exec-server
 * 有 Exited + Closed 两个终态才需要扣 2，照抄会稳定差一格、进度永不收敛）。
 */
export interface ProcessReadOutputResponse {
    chunks: ProcessOutputChunk[];
    /** 已产出的最大序号 + 1（含 Exit 占位）。maxBytes 有值时见 Request 注释。 */
    nextSeq: number;
    exited: boolean;
    exitCode?: number;
    /**
     * v1 恒与 exited 同值（本仓只有一个终态事件）。保留字段是为了与 Codex 形状
     * 一致，并为将来拆分 Exited/Closed 预留。**实现必须同值填充，不要留 false**，
     * 否则下游会误判流未结束。
     */
    closed: boolean;
    /**
     * 请求的 afterSeq 已被保留窗口驱逐时携带：窗口内最早可用序号。
     * 出现该字段即表示 (afterSeq, earliestAvailableSeq) 区间已丢失，
     * 丢失总量见 ProcessExit.droppedBytes。
     */
    earliestAvailableSeq?: number;
}
/**
 * attachSession 请求 data — 连接重建后把在途进程的输出投递重定向到本连接。
 *
 * 旧连接仍存活时**顶替并关闭旧连接**（对齐 exec-server 的 4409 语义）：宿主崩溃
 * 可能残留半死连接，若只允许「原 owner 已断」才 attach，会出现永远 attach 不上的
 * 死锁。attach 不改变任何授权状态（center 会话授权按 session key 定位）。
 */
export interface AttachSessionRequest {
    sessionId: string;
}
/** 会话内一个进程的摘要（存活与 TTL 内已退出的都返回）。 */
export interface ProcessSummary {
    processId: string;
    pid: number;
    alive: boolean;
    nextSeq: number;
    truncated: boolean;
}
/** attachSession 响应 data。 */
export interface AttachSessionResponse {
    /**
     * 存活进程 + 保留期内的已退出进程（后者 alive=false 但仍可 afterSeq 回读）——
     * 「命令跑完了但宿主崩了」是最常见的断连场景，只返回存活进程会让它无法恢复。
     */
    processes: ProcessSummary[];
    /** 被顶替的 client（仅供日志/审计，可能是列表以覆盖多进程分属不同旧 client）。 */
    previousOwner?: string;
}
/** getInfo 请求 data — 能力协商。无字段。 */
export interface GetInfoRequest {
}
/**
 * getInfo 响应 data。
 *
 * 存在的理由：sandbox-* 组件版本只记录不比对（wb-env install.rs 的
 * SAME_RELEASE_COMPONENTS 只含 WB_ENV/WB_ENV_MCP），老 CLI 配新客户端不会被判为
 * 组件不可用。不做能力探测就会静默退化。
 */
export interface GetInfoResponse {
    version: string;
    protocolVersion: number;
    /**
     * 能力字符串，v1 取值：
     *   processOutputSeq       ProcessOutputEvent 带 seq
     *   outputReplay           支持 ProcessReadOutput
     *   sessionAttach          支持 AttachSession
     *   tailTruncationSignal   ProcessExit 的 tailTruncated / droppedBytes 如实上报
     */
    capabilities: string[];
}
/** processOutput 反向事件 data — 流式进程输出数据。 */
export interface ProcessOutputEvent {
    processId: string;
    data: string;
    stream?: 'stdout' | 'stderr';
    /**
     * 进程级单调序号（从 1 开始，output 与 ProcessExit 共用同一空间）。
     * 接收方据此判断是否缺段；缺口由 ProcessReadOutput 的 earliestAvailableSeq
     * 与 ProcessExit.droppedBytes 表达。老客户端忽略此字段。
     */
    seq?: number;
}
/**
 * processExit 反向事件 data — 交互式进程退出通知。
 *
 * `decisionRecords` 为本次进程生命周期内累积的拦截记录（center 权威
 * DecisionRecord：action + domain + reason + matchRule，判定态由 record.action
 * 承载）；对于未触发任何拦截的进程，字段为空数组。
 */
export interface ProcessExitEvent {
    processId: string;
    exitCode: number;
    killed?: boolean;
    decisionRecords: DecisionRecord[];
    /**
     * 通用进程级指标透传 map（随 ProcessExit 带回宿主）。key 由业务侧约定。
     * center 决策指标约定 key（见 protocol_impl decision_ipc_metrics_keys）：
     *   centerDecideCount   = 该进程生命周期内决策 IPC 总次数（file+network+command）
     *   centerDecideCostUs  = 同窗口决策处理总耗时（微秒，center 内）
     *   centerDecideFileCount / centerDecideNetworkCount / centerDecideCommandCount = 三类分量
     * 数据源：center 侧 L3 (session,pid) 决策分桶（sandbox.monitor.query_session），
     * 桶随该 (session,pid) 首条 decide 懒创建，故计数即生命周期总量（无需差值）；
     * cli 退出时单次查询消费，并以 firstSeenMs 校验桶出生时间防 pid 复用残留。
     * center 不可达/校验失败时 metrics 缺省（fail-open）。
     * 注意：并发进程的计数按 (session,pid) 天然隔离，可跨进程求和；
     * 会话总量看 GetStatistics.decisionIpcTotal（center session 级聚合）。
     * （旧 decisionIpcBefore/After 为 cli 本地计数器口径，已随决策 IPC 迁 center 退役。）
     * 用 map 而非专用结构：后续新增维度只加 key，免改 proto/codegen。
     */
    metrics?: Record<string, string>;
    /**
     * 该进程输出是否曾被截断（兼容字段，= tailTruncated || droppedBytes > 0 的 OR）。
     * 含两种来源：maxOutputBytes/maxOutputMessages 主动限流、流式队列溢出后按 process
     * 隔离、以及尾流窗口到期。CLI 侧据此把结果标记为"输出已截断"而非"失败"。
     * **新代码应改读 tailTruncated / droppedBytes 两维**：尾部截断可接受，
     * 中段丢块则结果不可信，两者对下游处置完全不同。
     */
    outputTruncated?: boolean;
    /**
     * 环形缓冲覆盖丢弃的总字节数（含流内标记字节），仅发生过覆盖（dropped>0）
     * 时携带；genie/genie#150153——大输出静默缺中段，宿主可据此提示模型。
     * **中段丢块**：值为块边界向上取整的近似（宁可略高不可低报）。
     */
    droppedBytes?: number;
    /**
     * 进程级单调序号，与 ProcessOutputEvent.seq 共用同一空间。
     * **Exit 只占 1 个序号**：nextSeq = seq + 1。下游推导只能扣 1。
     */
    seq?: number;
    /**
     * 尾部输出不完整：根进程已退出，但尾流窗口到期仍未等到 reader EOF
     * （后台孙进程占住管道）。语义是"进程确实跑完了、最后几帧可能没收到"，
     * 与中段丢块（droppedBytes）不同——后者结果不可信。
     */
    tailTruncated?: boolean;
    /**
     * 注入 agent 的事件日志存在非法行或不可读，decisionRecords 可能不完整。
     * true 时必须同时携带 ipc_fail 记录，不能把空记录解释为没有发生决策。
     */
    auditIncomplete?: boolean;
}
/**
 * sandbox 端运行中业务事件统一上报通道。
 *        ReportEventRequest 是 sandbox-cli 专用 IPC 信封，host 端固定映射为
 *        sandbox_event；scene / action / status 决定具体场景，ext1~ext6 为
 *        JSON 字符串承载场景相关额外字段（与 host 端 ext1~ext6 列语义一致，
 *        本期默认只用 ext1，ext2~ext6 为预留扩展位，避免后续每加一个场景都
 *        要改 proto / 改类型）。
 *        sandbox 模块通过 EventReporter trait 调用，host 端在 onReverseRequest
 *        中识别 "ReportEvent" 命令并透传给 SandboxTelemetryReporter.ingestRawEvent。
 */
export interface ReportEventRequest {
    scene: string;
    action: string;
    status: string;
    costMs?: number;
    toolCallId?: string;
    ext1?: string;
    ext2?: string;
    ext3?: string;
    ext4?: string;
    ext5?: string;
    ext6?: string;
}
/**
 * bidirectional：cli 侧消费 center 响应时需反序列化（ProcessExit 统一决策记录
 * 透传链路，见 docs/process-exit-block-record-unification-design.md §4.4）。
 * 决策响应统一记录（原 BlockRecord，2026-08-21 评审优化更名）——
 *        allow/deny/ask **全态必返**（Decide* 响应 decisionRecord 恒有值，
 *        审计闭环不分态），action 内嵌进 record：脱离响应上下文转发
 *        （audit_shmem / ProcessExit）后仍可判态，业务侧据 action 即知为何，
 *        reason 无需分态值。
 *        结构：action（裁决本体，allow|deny|ask）+ domain（来源裁决入口）+
 *        reason（成因，center 权威值域）+ matchRule（命中规则摘要）。
 *        allow 的 record：reason 为命中类（命中 allow 规则）或 RULE_MISSING
 *        （fail-open 放行，如 network 空库）；matchRule 随命中填充。
 *        演进说明（error_code/error_description 模式）：reason 枚举即
 *        error_code（机器可 switch，center 权威定义，见枚举 doc）；matchRule
 *        的 ruleHint/pattern/category 承担 error_description 角色（人读 +
 *        规则列表 join key）。接线前的待启用值（http_intercept /
 *        forbidden_program / dangerous_url）由判定层接入时逐个点亮，单测锁死
 *        「当前判定层实际产出值集合」防漂移。
 *        例外路径（sandbox-exec 静态 profile）：本地拦截无 center 判定上下文，
 *        消费侧（sandbox-cli）从后置日志拿到被拦文件后回放一次 center
 *        Decide* 请求获得权威 record（Phase 2 接入项）。
 *        授权申请资格由消费端按设计文档 §1.3 契约从 record.action 推导（仅
 *        ask 触发申请，一切 deny 静默失败），不上 wire。
 */
export interface DecisionRecord {
    action: RuleAction;
    domain?: DecisionDomain;
    reason?: DecisionReason;
    /** 命中规则摘要：命中类来源时填充，RULE_MISSING 时缺省。 */
    matchRule?: MatchedRuleInfo;
    /**
     * 实际资源事实：与 matchRule（命中规则摘要）分离，供 ProcessExit 脱离请求
     * 上下文后仍能精确审批、展示和审计。字段按 domain 选择性填充。
     */
    path?: string;
    destinationPath?: string;
    operation?: DecisionOperation;
    host?: string;
    port?: number;
    scheme?: string;
    /**
     * 决策时点的敏感检测命中明细：仅 reason=SENSITIVE_INFO（decide_file 按需检测，
     * allow→ask 升级路径）时填充，元素结构与 DetectSensitiveInfoResponse.detectedItems
     * 同源（DetectedItem：明文+规则名+来源+加密能力）。无时效快照（展示/分流素材）。
     * 通道边界（v6 设计 docs/decide-file-sensitive-items-passthrough-design.md §3.9）：
     * 仅完整 record JSON wire（同机已鉴权 client，先例 detect 响应本就在送明文）；
     * 不进 shmem 定长事件（Windows 折叠路径无此键，cli 上 wire 前经 DETECT 缓存补全）；
     * 不进任何日志；不截断（1MB 检测上限天然上界）。
     */
    sensitiveItems?: DetectedItem[];
    /**
     * Notify 受理凭证：center 在 decide_file 命中时铸造并登记 PendingDetections
     * （TTL 5min，claim 一次性）；cli 在 ProcessExit 上 wire 前统一刷新（缓存命中重铸，
     * 保新鲜）；上层 NotifyEncryptionChoice 直接携带。
     * **同文件多条记录共享同一 id（按 path 去重契约）**：一次命令内同文件 N 次读
     * 产生 N 条 ask 记录，cli 补全按 path 去重后回填同一 id——Notify claim 一次性
     * 消费，上层必须**按 path 维度确认并 Notify 一次**（逐条 Notify 时第二条必然
     * claim 失败，属预期拒绝而非错误）。
     */
    detectionId?: string;
    /**
     * 记录组装来源（2026-09-16 新增）——**record 可信度判别**，与 reason 正交
     * （reason=为什么被拦，source=字段是谁算出来的）。见 DecisionRecordSource 值域：
     * center_rule / syslog_deny 的 operation 维度权威（内核或判定层给出），
     * cli_synthesized 的是 cli 从 SBPL 文本反推的推定值——下游**不得**据后者做按维
     * 回查/审批归因，应以 path 为主体改按 Read 维裁决。缺省（不传）等价
     * center_rule（老 client 兼容）。
     */
    source?: DecisionRecordSource;
    /**
     * DLP 拦截的请求事实（2026-11-05 新增）：仅 network 域 DLP worker 拦截时填充，
     * 其余路径缺省。见 DlpRequestInfo。
     */
    dlp?: DlpRequestInfo;
}
/**
 * bidirectional：cli 侧消费 center 响应时需反序列化（同 DecisionReason）。
 * 命中规则摘要（匹配素材分层，不散落 record 顶层）。命中类来源
 *        （rule / http_intercept / forbidden_program / dangerous_url——pattern
 *        分别为规则 pattern/target/program 名/域名）时填充；RULE_MISSING
 *        （无任何命中，兜底策略）时整个子结构缺省（结果由 record.action 表达）。
 */
export interface MatchedRuleInfo {
    /**
     * 命中规则的原始标识串（零加工透传，规则列表 join key —— 宿主规则清单显示
     * 什么就回什么，可按 pattern 回找/编辑命中规则）：file=original_path（用户
     * 下发 path 原文，目录 \** 增强与占位符展开不回显；** 兜底裁决时为兜底规则
     * 原文，通常即 "**"）；network=endpoint 原文；cmd=cmd 主字段（args 不拼接）。
     */
    pattern?: string;
    /**
     * 规则自带的原因文本（当前仅 cmd_rules 的 reason 字段有值，file/network
     * 规则模型无 reason 字段，缺省）。
     */
    ruleHint?: string;
    /**
     * 命中规则所属层（enterprise/temp/global/session/auto_grant）。
     * 授权申请资格不按 category 分支（决策 #15：仅 ask 触发，一切 deny 静默
     * 失败），category 仅作审计/展示（规则列表 join key 的一部分）。
     */
    category?: RuleCategory;
    /** 宿主提供的不透明规则身份；沙箱仅随实际胜出规则透传，不用于裁决。 */
    ruleRef?: string;
}
/**
 * 单条敏感信息命中项,携带来源信息,供审批询问展示与对账。
 *       **全链路唯一结构**:detect 响应 / PendingDetections 登记 / 审批请求 / 审批响应 都用它,
 *       不额外定义 ApprovalItem。rule_name 直接存规则名(非 rule_id):协调器经 DetectView
 *       传入的规则名映射快照在 detect 出口就映射好,下游(pending/审批)不再二次映射。
 *       rule_id 为命中规则的 id(通路 B),仅供 center 内部给自动生成的 CipherEntry 派生展示名
 *       (判 source:自定义规则用 rule.name、系统预置规则用 rule.id),不对外展示;
 *       与 rule_name 不冗余——rule_name 服务审批展示,rule_id 服务内部命名。
 *       - 通路 A(明文密钥对精确匹配)命中:rule_name 为空、rule_id 为空,source="plaintext"(命中已记录明文条目);
 *       - 通路 B(betterleaks 正则规则)命中:rule_name 为命中规则的 name、rule_id 为命中规则的 id,source="regex";
 *         若 rule_id 在映射快照中找不到(规则被删/未加载),rule_name 为空但 source 仍为 "regex"(rule_id 仍带出)。
 *       - 逆向检测(detect_mode=reverse)命中:rule_name/rule_id/category 均空,source="cipher",cipher 字段填命中的
 *         cipher 串(上层替换依据),plaintext 为该 cipher 反查得到的明文。逆向只走 cipher 精确多模式匹配,不走 betterleaks。
 *       bidirectional 因 detect 响应(需 Serialize 发出)、审批请求(center 发,Serialize)、
 *       审批响应(原样带回,center 收,Deserialize)三处都要用。
 */
export interface DetectedItem {
    plaintext: string;
    ruleName?: string;
    source: string;
    /**
     * 命中规则的 id(通路 B,仅 center 内部消费:给 allow_cipher 自动生成的 CipherEntry 派生展示名、
     * extract_prefix 前缀提取反查规则 regex;判 source:自定义/企业规则用 rule.name、system 预置用 rule.id)。
     * 通路 A / betterleaks 空 RuleID / 逆向检测为空。client 回传方向(notify/approval-response 回带)
     * 携带时 center 以命中集为权威、忽略回传值(CR#2 防伪造前缀)。
     */
    ruleId?: string;
    /**
     * 命中数据的来源层级(2026-09-08 评审定档):上层据此前置分流(如 enterprise 命中不可降级、
     * system 条目走默认审批文案)。值 = 胜出数据源的 CipherRuleSource:
     * - 通路 B 命中:胜出规则(同明文多条规则命中按 enterprise > user > system 取胜者)的 source;
     * - 通路 A 命中:胜出条目(仅 source ∈ {user, enterprise} 的启用条目参与通路 A,同明文多 entry 命中按 enterprise > user 取胜者;preset 自动生成条目不参与)的 source;
     * - 逆向检测(source="cipher"):反查到的 entry 的 source。
     * 与 source(检测通路)正交:source 答「哪条通路找到的」,cipherSource 答「胜出数据属于哪一层」。
     * client 回传方向(notify/approval-response 回带)携带时 center 以命中集为权威、忽略回传值。
     */
    cipherSource?: CipherRuleSource;
    category?: string;
    cipher?: string;
    /**
     * 命中项的裁决 action(2026-09-08 评审定档,center 下发前已按多规则合并定档):
     * - allow:命中项放行明文——**center 侧已在检测出口剔除,正常链路不会下发 allow 项**
     *   (防御位:逆向/缓存重放等特殊路径若出现,上层按放行处理);
     * - deny:命中项拒绝访问——decide_file 按需检测路径据此直接合成 deny(异步确认模式);
     *   普通 detect 保留上报(审计可见性),上层据此前置分流;
     * - ask:走既有加密授权链路(现状行为)。
     * 值 = 胜出规则(通路 B)或胜出 entry(通路 A)的 action,缺省 ask;
     * 跨通路冲突取最严(deny > ask > allow)。多规则命中合并见 DetectRule.action @doc。
     * client 回传方向携带时 center 以命中集为权威、忽略回传值。
     */
    action?: RuleAction;
    /**
     * 命中项的审批选项集(Q3 定档 + 能力归一,2026-09-08 评审):
     * - 值 = 胜出规则的 DetectRule.ask_options(空=缺省全集 {allow_cipher, allow_plaintext, deny}),
     *   **再 ∩ 命中项加密能力**——center 下发前已归一,不可加密命中项(高熵宽泛规则/workbuddy 规则/
     *   无合法派生来源,原 supports_encryption=false 语义)的选项集**不含 allow_cipher**(可退化为
     *   [allow_plaintext, deny] 或仅 [deny]);通路 A 命中取 entry 自身 ask_options
     *   (entry 级定制,Q11 追加定档;缺省 None=全集),不再恒缺省全集。
     * - **取代原 supports_encryption 字段 5**(随本变更退役,字段号不复用):"是否可加密"由
     *   ask_options 是否含 allow_cipher 表达,信息无损且上层零二次计算——审批 UI 直接按选项集渲染,
     *   不再存在"规则选项 ∩ 能力"的双读(原 supports_encryption 与 ask_options 两字段交叉判定的合并逻辑
     *   收敛到 center 下发前单点完成);center apply_decision 拦截逻辑同样改读 ask_options。
     * - **随胜者**(Q3 改档,2026-09-08):同明文多规则合并时选项集随胜出规则(与归因同源),
     *   center 单点下发已归一值;原「上层取交集」口径废弃——上层不得再对多命中取交集
     *   (交集可能意外收窄,如 [allow_cipher,deny]∩[allow_plaintext,deny]=[deny],
     *   两个合法定制合并后只剩拒绝)。
     * - **弱脱敏判据**(2026-09-09 中文/混合明文增强,阈值 0.90):center 按 flip 结构
     *   预判翻转后**原样保留**占比(前缀段 + 符号/中文等不可映射位 / 明文总位数,与 flip
     *   输出逐位同构,不真跑哈希);保留 ≥90% → 剔除 allow_cipher(密文 90%+ 与明文相同,
     *   「允许脱敏」选项无意义——如中文规则命中的纯中文/中文主体明文)。归一入口与加密
     *   能力(supports_encryption)同点:normalize_ask_options 的
     *   can_encrypt = supports_encryption && !weak_mask。
     * - client 回传方向(notify/approval-response 回带)携带时 center 以命中集为权威、忽略回传值。
     * - 逆向检测(source="cipher")省略本字段(逆向是还原,不触发审批选项)。
     */
    askOptions?: ApprovalDecision[];
}
/**
 * DLP 拦截的请求事实。仅 sandbox-cli 内嵌网关解密后由 DLP worker 判定拦截
 *        （domain=network、reason=sensitive_info）时填充，供宿主审计中心展示
 *        「哪个 URL、哪个文件、怎么命中」；命中规则名在 record.sensitiveItems[].ruleName。
 *        URL 去掉 query 与 fragment（可能带 token），不带请求正文。
 */
export interface DlpRequestInfo {
    url?: string;
    method?: string;
    filename?: string;
    hitVia?: string;
}
