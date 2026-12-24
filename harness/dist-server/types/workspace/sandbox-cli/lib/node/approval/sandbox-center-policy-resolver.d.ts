import type { DecisionRecord } from '../../common/protocol.generated.js';
import type { SecurityCenterCommandRule } from '../../common/rule-config.js';
import type { SandboxCenterClient } from '../center/sandbox-center-client.js';
import type { SandboxAttributionResult } from '../policy/attribution/sandbox-attribution.js';
import { type FileBlockRecord } from '../policy/records/decision-record-projection.js';
import type { FilePolicyClassification } from './file-policy-assessment.js';
type FileSafetyOperation = 'read' | 'write' | 'delete' | 'access';
export interface CenterPolicyAttribution<NetworkRecord = unknown> extends SandboxAttributionResult<FileBlockRecord, NetworkRecord> {
    decisionRecords: DecisionRecord[];
    actionableDecisionRecords: DecisionRecord[];
    unmappedDecisionRecords: DecisionRecord[];
}
interface SandboxCenterPolicyLogger {
    info?(message: string): void;
    warn?(message: string): void;
}
interface SandboxCenterPolicyResolverOptions {
    client?: SandboxCenterClient;
    sessionId: string;
    commandSessionId?: string;
    command: string;
    powerShellPath?: string;
    signal?: AbortSignal;
    cwd: string;
    logger?: SandboxCenterPolicyLogger;
}
interface SandboxCenterFilePolicyResult {
    classification: FilePolicyClassification;
    hasAsk: boolean;
}
export interface CenterCommandRule extends SecurityCenterCommandRule {
    matchedPattern?: string;
    ruleRef?: string;
    simplePowerShellCommand?: boolean;
}
export declare class SandboxCenterPolicyResolver {
    private readonly options;
    private commandDecision?;
    /** 本次裁决命中的 allow 规则 pattern；allow 是静默放行，仅用于补记审计。 */
    private readonly commandAllowMatches;
    /**
     * 本次裁决命中的**全部** ask 规则（按候选段顺序去重）。
     *
     * `requestCommandRule()` 只把**第一条** ask 作为弹窗主体返回，但复合命令的
     * 其余段可能命中别的 ask 规则。宿主据此判断「本次批准是否覆盖了整条命令
     * 的全部 ask」——只展示了一条却复用批准放行整条命令，等于替用户批准了他
     * 没看过的规则（genie/genie#195985 CR）。
     */
    private readonly commandAskMatches;
    private skippedCommandCandidate;
    private commandAllowMatchesTaken;
    private readonly commandSessionId;
    constructor(options: SandboxCenterPolicyResolverOptions);
    resolveCommandRule(): Promise<CenterCommandRule | undefined>;
    /**
     * 取出本次裁决命中的全部 ask 规则（含 `resolveCommandRule()` 返回的那条）。
     *
     * 只读快照，可重复调用：调用方通常先 `await resolveCommandRule()` 再取这里。
     * 裁决未发起（如本机路径根本没调 Center）时返回空数组。
     */
    takeCommandAskMatches(): readonly CenterCommandRule[];
    /** 本次命令拆解中是否存在无法静态解析命令根而被跳过的候选段。 */
    hasSkippedCommandCandidate(): boolean;
    /**
     * 本次裁决是否已发起（`resolveCommandRule()` 被调用过）。调用方用它区分
     * 「没问 Center」与「问了、没有 ask 规则」——前者不能当成「没有其他 ask」。
     */
    hasResolvedCommandRule(): boolean;
    /**
     * 取出本次裁决命中的 allow 规则。一次性消费：resolver 实例被复用时（如同一条
     * 命令重试）重复返回会让同一次命中落两遍审计。
     */
    takeCommandAllowMatches(): readonly string[];
    /** Recover only the known macOS rule_fallback shape, never a generic unmapped denial. */
    recoverAttribution<N>(attribution: CenterPolicyAttribution<N>): Promise<CenterPolicyAttribution<N>>;
    /** Sandbox restores synthesized asks on a guessed operation; observed verdicts on the same path supersede them. */
    private dropSupersededSynthesizedAsks;
    private recoverCliSynthesizedRead;
    /** Consume Center verdicts, including recovered fallbacks; never infer operations from commands. */
    applyFilePolicy(attribution: CenterPolicyAttribution): SandboxCenterFilePolicyResult;
    /** Pre-operation checks for bulk-delete targets, not a post-exec macOS replay. */
    requestFilePolicy(fileBlocks: readonly FileBlockRecord[]): Promise<SandboxCenterFilePolicyResult>;
    private requestCommandRule;
    private posixCommandSegments;
    private makeCommandRule;
}
/** All operation bits must be covered before allow; any deny wins over ask/allow. */
export declare function classifyCenterFileBlocks(fileBlocks: readonly FileBlockRecord[], decisions: readonly DecisionRecord[]): FilePolicyClassification;
export declare function extractStaticFileSafetyPathCandidates(command: string): string[];
export declare function inferStaticFileSafetyOperation(command: string): FileSafetyOperation;
export declare function isCommandAskDecision(decision: DecisionRecord): boolean;
/**
 * 一条命令 ask 规则的身份：优先 ruleRef（唯一标识一条用户规则），退回 pattern
 * （老 center / 无 ruleRef 的兜底形态）。
 *
 * 两个来源是**不同命名空间**：加前缀区分，避免 `ruleRef` 恰好等于某个 pattern
 * 时被当成同一条规则。空串按「未提供」处理——`makeCommandRule` 本身就用
 * `...(ruleRef ? { ruleRef } : {})` 把空串归一成 undefined，此处口径必须一致，
 * 否则 `??` 会把空串当成有效身份、永远匹配不上。
 *
 * 两者都没有时返回 undefined：调用方必须把它当成「无法证明是同一条规则」，
 * 不做任何复用（fail-safe）。
 */
export declare function commandAskRuleIdentity(ruleRef: string | undefined, pattern: string | undefined): string | undefined;
export {};
