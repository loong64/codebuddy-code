/**
 * 安全中心 v3 下发契约（camelCase，精确对齐后端 clientSecurity payload）与到内部规范化策略的纯翻译。
 * 放在 @genie/product 以便 workbuddy-server（daemon）与 agent-cli（sidecar）共用同一真值来源。
 */
/**
 * /v3/config 顶层下发的企业客户端安全策略，与 productFeatures/models 同级。
 * 外层为元数据 wrapper，真正三段配置在 `config` 下（对齐后端方案 §2.3）。
 */
export interface RemoteClientSecurity {
    /** 固定 "enterprise"，客户端据此渲染来源条。 */
    source?: string;
    policyId?: number;
    priority?: number;
    /** 策略 updated_at，客户端可用于本地缓存比对。 */
    policyVersion?: string;
    /** 三大功能区配置。 */
    config?: RemoteSecurityCenterConfig;
    /**
     * 强制锁定字段路径列表。本期与 applyMode 一并不消费——托管态按「下发即整体锁定」处理，
     * 保留字段以对齐后端契约、便于后续按路径细粒度锁定。
     */
    enforceLocks?: string[];
}
/**
 * 下发的单条有序规则。与本地 settings.json 的规则同构，但省略 `source`——
 * 托管规则的来源一律由客户端重写为 'enterprise'，不信下发值（见 translateRemoteSecurityCenter）。
 */
export interface RemoteOrderedFileRule {
    id?: string;
    path?: string;
    read?: string;
    write?: string;
    delete?: string;
}
export interface RemoteOrderedCommandRule {
    id?: string;
    prefix?: string[];
    action?: string;
    reason?: string;
}
export interface RemoteOrderedNetworkRule {
    id?: string;
    domain?: string;
    action?: string;
}
/**
 * 下发的有序规则三类。与 settings.json 的 sandbox.orderedRules 同构，但不带
 * presetVersion / customized——那是本地落盘概念，overlay 时由客户端填。
 */
export interface RemoteOrderedRules {
    file?: {
        rules?: RemoteOrderedFileRule[];
    };
    command?: {
        rules?: RemoteOrderedCommandRule[];
    };
    network?: {
        rules?: RemoteOrderedNetworkRule[];
    };
}
/**
 * 端侧审批弹框「可见操作」预设（企业下发口径）。
 *
 * 下发的是**语义化预设**而不是 center 的 `askOptions[]` 原始数组：后端与管理台不必理解
 * center 的归一规则（`askOptions ∩ 加密能力`），端上一处翻译成 action/askOptions 即可，
 * 将来加档只改 `SENSITIVE_RULE_POLICY_PRESETS` 一张表。
 *
 *   - `all_three`    允许 / 允许并脱敏保护 / 禁止（缺省，与 center 缺省全集一致）
 *   - `mask_or_deny` 允许并脱敏保护 / 禁止（无明文放行）
 *   - `deny_only`    仅禁止——走 `action: 'deny'`，命中即拒、根本不弹框
 */
export type RemoteSensitiveRulePolicy = 'all_three' | 'mask_or_deny' | 'deny_only';
/**
 * 企业下发的一条自定义检测规则。
 *
 * `toml` 是完整的 `[[rules]]` 块原文，与客户端手动添加用的是同一格式（端上不解析块内容，
 * 只做「有没有 regex」的轻校验）——真正的块校验在 sandbox-center，它才是权威。
 *
 * `id` 是**企业侧**稳定标识，仅供端上做增量 diff / 账本；它**不是** center 主键：
 * center 的 AddRule 会用自己生成的 UUID 覆写块内 id，故端上靠 regex 做身份解析。
 *
 * `policy` 只能作为**请求的兄弟字段**下发，塞不进 `toml`：center 的块校验
 * 限定顶层只允许 `rules` 键、字段限 regex/entropy/filter/secretGroup/keywords/description。
 */
export interface RemoteSensitiveRule {
    id?: string;
    name?: string;
    toml?: string;
    /** 端侧弹框可见操作预设；缺省 `all_three`（存量下发零行为变化）。 */
    policy?: RemoteSensitiveRulePolicy;
}
/** 下发的沙箱网络防护开关（字段名对齐本地 settings.json 的 `sandbox.network`）。 */
export interface RemoteSandboxNetworkProtection {
    /** 网络严格模式：沙箱内指令强制走安全网络代理，拒绝直连。仅 macOS 有执行面。 */
    networkStrictMode?: boolean;
    /** 拦截恶意网站（恶意域名库）。 */
    maliciousDomainProtectionEnabled?: boolean;
    /** HTTP 明文请求拦截：本地链接（loopback）/ 远程链接各一态。 */
    httpIntercept?: {
        remote?: string;
        local?: string;
    };
}
/** 下发的自动备份配置（字段名对齐本地 settings.json 的 `sandbox.fileBackup`）。 */
export interface RemoteFileBackupConfig {
    enabled?: boolean;
    /** 备份总上限（MB）。 */
    maxSizeMB?: number;
    /** 单文件大小上限（MB），超过的文件不备份。 */
    modifyBackupThresholdMB?: number;
}
export type RuntimeSecurityScene = 'prompt' | 'toolCall' | 'toolResult';
export type RuntimeSecurityCategory = 'promptInjection' | 'informationTheft' | 'harmfulContent' | 'privacyLeakage' | 'malwareDownload' | 'maliciousNetwork' | 'systemDamage' | 'dangerousExecution';
export type RuntimeSecurityAction = 'ignore' | 'warn' | 'requireApproval' | 'deny' | 'notApplicable';
export type RuntimeSecurityFailureMode = 'open';
export type RuntimeSecurityMatrix = Record<RuntimeSecurityScene, Record<RuntimeSecurityCategory, RuntimeSecurityAction>>;
export interface RemoteRuntimeSecurity {
    enabled: boolean;
    schemaVersion: 1;
    timeoutMs: number;
    failureMode: RuntimeSecurityFailureMode;
    matrix: RuntimeSecurityMatrix;
}
/** clientSecurity.config —— 五大功能区（camelCase，精确对齐后端 payload）。 */
export interface RemoteSecurityCenterConfig {
    sandbox?: {
        enabled?: boolean;
        /** 缺省/true=展示「默认权限」选择器；仅显式 false 隐藏。不影响沙箱本身是否启用。 */
        showDefaultPermission?: boolean;
        /**
         * 有序规则三类，与本地运行时真值格式同构。取代旧的
         * fileProtection / commandControl / networkAccess 三段粗粒度 DSL——
         * 后者只能表达 ask、且 read/write/delete 被迫同值，下发不了真 deny。
         */
        orderedRules?: RemoteOrderedRules;
        /**
         * 程序黑名单：命中即禁止（动作固定，不下发 action），不按平台拆分。
         * 与本地 settings.json 的 `sandbox.programBlacklist` 同名同构；端上按宿主平台规范化程序名
         * （Windows 补 `.exe`、大小写归一），非法项逐条剔除。
         */
        programBlacklist?: string[];
        aiTempFileCleanup?: boolean;
        /**
         * 文件严格模式（原「高级拦截能力」）：沙箱进程以 Windows 受限令牌运行。
         * 与本地 settings.json 的 `sandbox.advancedInterceptionEnabled` 同名；仅 Windows 有执行面。
         */
        advancedInterceptionEnabled?: boolean;
        /**
         * 网络防护开关，与本地 settings.json 的 `sandbox.network` 同名同构。
         * 每个字段独立托管：未下发的字段端上沿用本地设置。
         */
        network?: RemoteSandboxNetworkProtection;
        /**
         * 自动备份，与本地 settings.json 的 `sandbox.fileBackup` 同名同构。逐字段托管，
         * 未下发的字段沿用本地设置；不受上面 `enabled`（沙箱总开关）约束，总开关关闭时照常解析。
         */
        fileBackup?: RemoteFileBackupConfig;
    };
    dataSecurity?: {
        secureGatewayEnabled?: boolean;
        transitEncryption?: boolean;
        deleteProtection?: boolean;
        batchDeleteApprovalThreshold?: number;
    };
    runtime?: {
        enabled?: boolean;
        tools?: {
            nodejs?: boolean;
            python?: boolean;
            gitBash?: boolean;
            brokeredShell?: boolean;
        };
    };
    /**
     * 敏感保护。下发主开关 + 企业自定义检测规则 + 企业敏感数据条目；
     * 端上按「下发即整体锁定」把两个 tab 变只读，并把规则/条目真正灌进 sandbox-center。
     *
     * 内置规则库**不受影响**（全部保留）：sandbox-center 侧「加密脱敏必须关联 enabled 的内置规则」
     * 是硬约束，禁用内置会让「允许并加密保护」整档失效。企业规则只接管「用户自定义」这一层。
     */
    sensitiveProtection?: {
        /** 缺省/非布尔=开启；仅显式 false 关闭。与本地 pickSensitiveProtectionEnabled 同口径。 */
        enabled?: boolean;
        /**
         * 文件读前检测：Agent 读文件时，内容进入工具前先由 sandbox-center 扫描敏感信息
         * （#163495）。仅显式 true 且 enabled 为开时生效；缺省/非布尔=关闭，
         * 保持只在工具结果送进模型前扫描。
         */
        preReadDetection?: boolean;
        rules?: {
            custom?: RemoteSensitiveRule[];
        };
    };
    runtimeSecurity?: RemoteRuntimeSecurity;
    /**
     * AI 安全防护逐项托管：每项未下发或值非法时沿用本地设置，下发合法值即强制生效并锁定该项。
     * 不设总开关：管理台的「全部禁用」由后台展开为逐项强制关闭后下发。
     */
    aiSecurityReview?: {
        /** 企业指定的审查模型 id，优先于用户配置与默认选择；不在可用模型中时端侧回退默认选择。 */
        reviewerModel?: string;
        modelBehaviorReview?: {
            enabled?: boolean;
        };
        riskContentProtection?: {
            enabled?: boolean;
        };
        assistedApproval?: {
            mode?: 'off' | AssistedApprovalMode;
        };
    };
}
export type AssistedApprovalMode = 'silent' | 'risk_hint';
export type AssistedApprovalConfig = {
    enabled: false;
    mode?: AssistedApprovalMode;
} | {
    enabled: true;
    mode: AssistedApprovalMode;
};
export declare const MODEL_BEHAVIOR_CUSTOM_RULE_MAX_COUNT = 5;
export declare const MODEL_BEHAVIOR_CUSTOM_RULE_MAX_CODE_POINTS = 300;
export declare function truncateModelBehaviorCustomRule(value: string): string;
export declare function normalizeModelBehaviorCustomRules(raw: unknown): string[];
export interface SecurityReviewUserConfig {
    modelBehaviorReview: {
        enabled: boolean;
        customRules?: string[];
    };
    riskContentProtection: {
        enabled: boolean;
    };
    assistedApproval: AssistedApprovalConfig;
    /** 用户在 settings.json 中指定的审查模型 id；企业下发时以企业为准。 */
    reviewerModel?: string;
}
export type SecurityReviewConfigPatch = {
    feature: 'securityProtection';
    enabled: boolean;
} | {
    feature: 'modelBehaviorReview';
    enabled?: boolean;
    customRules?: string[];
} | {
    feature: 'riskContentProtection';
    enabled: boolean;
} | ({
    feature: 'assistedApproval';
} & AssistedApprovalConfig);
export type TurnSecurityReviewPolicy = Readonly<{
    modelBehaviorReviewEnabled: boolean;
    modelBehaviorReviewCustomRules?: readonly string[];
    riskContentProtectionEnabled: boolean;
    assistedApprovalMode: 'manual' | AssistedApprovalMode;
    sandboxAssistedApprovalMode: 'manual' | AssistedApprovalMode;
    /** 本轮生效的审查模型 id：企业配置优先于用户配置。 */
    reviewerModel?: string;
    hostFacts?: ToolRiskReviewHostFacts;
}>;
export interface ToolRiskReviewHostFacts {
    version: 1;
    workspaceMemory: {
        enabled: boolean | 'unresolved';
        root?: string;
        dailyLogPattern?: 'YYYY-MM-DD.md';
        projectMemory?: 'MEMORY.md';
    };
}
export interface SecurityReviewConfigEnvelope {
    version: 1;
    config: SecurityReviewUserConfig;
    constraints: {
        /** 旧版本 CLI 要求必填；企业托管值已叠加进 config，此处仅与之保持一致。 */
        assistedApprovalDisabled: boolean;
    };
    hostFacts?: ToolRiskReviewHostFacts;
}
export declare const SECURITY_REVIEW_CONFIG_ID = "security_review";
export declare function isSecurityReviewPermissionMode(mode: unknown): boolean;
export declare function isSecurityReviewConfigEnabled(config: SecurityReviewConfigEnvelope): boolean;
export declare const DEFAULT_SECURITY_REVIEW_USER_CONFIG: Readonly<SecurityReviewUserConfig>;
/** 审查模型 id 来自本地配置或企业下发：仅保留去空白后非空且长度受限的字符串。 */
export declare function normalizeReviewerModelId(raw: unknown): string | undefined;
export declare function normalizeSecurityReviewUserConfig(raw: unknown): SecurityReviewUserConfig;
export declare function toTurnSecurityReviewPolicy(config: SecurityReviewUserConfig, assistedApprovalDisabled: boolean | undefined): TurnSecurityReviewPolicy;
/**
 * ProductConfiguration.config.securityCenter 下的安全中心配置。
 * 与 clientSecurity 企业托管策略分开，不触发托管锁定。
 */
export interface LegacySecurityCenterDefaults {
    defaultSandboxRules?: unknown;
    /** 个人配置同步默认开启，仅显式 false 时关闭。 */
    syncEnabled?: boolean;
}
/** 校验规范化后的 AI 安全防护企业托管值；逐项可选，未下发的项沿用本地设置。 */
export interface ResolvedManagedAiSecurityReview {
    reviewerModel?: string;
    modelBehaviorReview?: {
        enabled: boolean;
    };
    riskContentProtection?: {
        enabled: boolean;
    };
    assistedApproval?: AssistedApprovalConfig;
}
/** AI 安全防护各控件的企业托管锁定状态（模式 2：不隐藏卡片，逐项置灰锁定）。 */
export interface SecurityReviewManagedLocks {
    modelBehaviorReview?: boolean;
    riskContentProtection?: boolean;
    assistedApproval?: boolean;
    customRules?: boolean;
    /**
     * 企业下发模型行为审查时，本地自定义规则不进入审查模型（员工可借规则文本干扰企业强制的审查）；
     * 界面仍展示原规则并标注不生效。仅随安全中心整体托管锁定时规则只读但照常生效。
     */
    customRulesInactive?: boolean;
}
/**
 * 安全中心整体托管时，AI 安全防护是否随之整体只读（三个开关与自定义规则全部锁定，未下发的项保持本地值）。
 * 暂不启用：开启后已托管企业的成员会被锁定在各自当前的开关状态，需产品确认后再打开。
 */
export declare const SECURITY_REVIEW_FOLLOWS_MANAGED_SECURITY_CENTER = false;
/**
 * 根据企业策略计算 AI 安全防护各子项是否被锁定：默认只按 aiSecurityReview 逐项锁定；
 * 随安全中心整体托管时，托管期间全部锁定。
 */
export declare function resolveSecurityReviewManagedLocks(policy: Pick<ResolvedSecurityCenterPolicy, 'managed' | 'aiSecurityReview'>, options?: {
    followManagedSecurityCenter?: boolean;
}): SecurityReviewManagedLocks;
/** 把企业托管的 AI 安全防护值以内存 overlay 方式叠加到本地用户配置上，不修改落盘 settings.json；企业撤回后自动恢复本地值。 */
export declare function applyManagedSecurityReviewOverlay(local: SecurityReviewUserConfig, policy: Pick<ResolvedSecurityCenterPolicy, 'aiSecurityReview'>): SecurityReviewUserConfig;
/** 规范化后的内部策略：仅包含 v3 实际下发的分区，下游各取所需。 */
export interface ResolvedSecurityCenterPolicy {
    /** clientSecurity.config 含 sandbox/dataSecurity/runtime/sensitiveProtection 任一即为 true。 */
    managed: boolean;
    /**
     * 策略版本（clientSecurity.policyVersion，后端填 updated_at 的 ISO8601）。仅托管且后端
     * 下发时有值。端上用它做「同一版本只处理一次」的水位比对，避免重复执行有副作用的调和。
     */
    policyVersion?: string;
    sandboxEnabled?: boolean;
    /** 未下发时 undefined（=展示）；显式 false 才隐藏「默认权限」选择器。 */
    showDefaultPermission?: boolean;
    /**
     * 校验并规范化后的下发规则，source 已重写为 'enterprise'。
     * 每类独立：某类非法或未下发时该类为 undefined，运行时对该类保留本地规则
     * （与 toManagedOrderedRules 的逐类 overlay 语义一致）。
     */
    orderedRules?: ResolvedManagedOrderedRules;
    /**
     * 校验后的沙箱防护托管值。逐字段可选：未下发或非法的字段为 undefined，运行时该字段保留本地设置。
     * 整体不存在 = 企业没管任何防护开关。
     */
    sandboxProtection?: ResolvedManagedSandboxProtection;
    /**
     * 自动备份托管值。只含类型正确的字段（布尔 / 有限数值），数值范围由消费方用 sandbox-cli 的
     * `parseFileBackupConfig` 按本地口径解析。整体不存在 = 企业没管自动备份。
     */
    fileBackup?: RemoteFileBackupConfig;
    dataSecurity?: {
        /** 未下发时为 undefined（区别于显式 false），UI 据此回落到默认「已启用」展示。 */
        securityGatewayEnabled?: boolean;
        /** 未下发时为 undefined（区别于显式 false），UI 据此回落到默认「已启用」展示。 */
        transmissionEncryptionEnabled?: boolean;
        deleteProtectionEnabled: boolean;
        batchDeleteApprovalThreshold: number;
        safeDeleteRuntimeEnabled: boolean;
    };
    bundledRuntime?: {
        enabled: boolean;
        tools: {
            node: boolean;
            python: boolean;
            gitBash: boolean;
            brokeredShell: boolean;
        };
    };
    /**
     * 敏感保护托管值。未下发该分区时为 undefined——下游据此区分「托管但没管敏感保护」
     * （保持本地可改）与「托管且下发了敏感保护」（主开关按下发值锁死、两个 tab 只读）。
     *
     * rules **未下发**（不是数组）时为 undefined，与「下发了空数组」语义不同：
     * 空数组 = 企业把规则全撤了（端上要删掉之前下发的），undefined = 企业没管这一类。
     *
     * 注意：批里有非法条**不再**让整类变 undefined（2026-09-11 改档为逐条剔除），
     * 被剔的条目见 `rejectedRules`。故「全部非法」的结果是空数组而非 undefined——
     * 语义上等同「企业撤回全部」，这是剔除模型的必然推论。
     */
    sensitiveProtection?: {
        enabled: boolean;
        /** 仅下发了布尔值时存在；缺省按关闭处理，见 RemoteClientSecurity 同名字段。 */
        preReadDetection?: boolean;
        rules?: ResolvedSensitiveRule[];
        /**
         * 本轮被剔除的非法规则（仅在有剔除时存在）。纯诊断用途：daemon 调和打日志，
         * 将来 Admin 可回显给管理员。**不参与任何判定**。
         */
        rejectedRules?: RejectedSensitiveRule[];
    };
    /** 完整校验通过且 enabled=true 的企业运行时安全策略。 */
    runtimeSecurity?: RemoteRuntimeSecurity;
    /** 企业下发的 AI 安全防护托管项（逐项独立，不触发全局 managed）。 */
    aiSecurityReview?: ResolvedManagedAiSecurityReview;
}
/**
 * 被剔除的企业规则 —— 仅用于诊断（日志 / 将来 Admin 回显）。
 *
 * 「剔除而非整类丢弃」必须配可观测性：只剔不报 = 管理员以为 N 条都生效、实际少了几条，
 * 那是静默的安全缺口。`index` 是**下发数组里的 0-based 下标**，便于对上管理员看到的行号。
 */
export interface RejectedSensitiveRule {
    index: number;
    /** 英文短语（`missing id` / `toml has no regex` / `unknown policy "x"` 等），只进日志不进 UI。 */
    reason: string;
    /** 有 id 时带上，便于在 Admin 侧定位；缺 id 正是被剔原因之一，故可选。 */
    id?: string;
}
/** 校验结果：通过的规则 + 被剔除的条目。 */
export interface ManagedSensitiveRulesResult {
    rules: ResolvedSensitiveRule[];
    rejected: RejectedSensitiveRule[];
}
/** 端侧审批三态（对齐 center 的 `ApprovalDecision`）。 */
export type ResolvedSensitiveApprovalDecision = 'deny' | 'allow_plaintext' | 'allow_cipher';
/** 规则命中行为（对齐 center 的 `RuleAction`）。 */
export type ResolvedSensitiveRuleAction = 'allow' | 'deny' | 'ask';
/**
 * 校验规范化后的企业检测规则。`regex` 是从 toml 块里提取出来的正则串——
 * daemon 侧用它做身份解析（center 的规则去重键就是 regex），省得每次重新解析 toml。
 *
 * `action` / `askOptions` 是 `policy` 预设翻译后的结果，daemon 原样透给 center：
 * 两者**互斥**——center 规定 `action != 'ask'` 时 askOptions 置 None，故 `deny_only`
 * 只带 action、另两档只带 askOptions（都不带 action，走缺省 ask）。
 */
export interface ResolvedSensitiveRule {
    id: string;
    name: string;
    toml: string;
    regex: string;
    /** 仅 `deny_only` 有值（'deny'）；另两档走 center 缺省 ask。 */
    action?: ResolvedSensitiveRuleAction;
    /** 仅 ask 档有值；`deny_only` 不带（否则与 action 语义冲突）。 */
    askOptions?: ResolvedSensitiveApprovalDecision[];
}
/**
 * 预设 → center 字段的唯一映射表。加档只改这里。
 *
 * `deny_only` 刻意不带 askOptions：center 明确 `action != 'ask'` 时 askOptions 置 None，
 * 同时带两个字段属于自相矛盾的下发。
 */
export declare const SENSITIVE_RULE_POLICY_PRESETS: Record<RemoteSensitiveRulePolicy, {
    action?: ResolvedSensitiveRuleAction;
    askOptions?: ResolvedSensitiveApprovalDecision[];
}>;
export type ManagedOrderedRuleAction = 'allow' | 'ask' | 'deny';
export type ManagedOrderedRuleSource = 'enterprise' | 'preset' | 'user';
export interface ManagedOrderedFileRule {
    id: string;
    source: ManagedOrderedRuleSource;
    path: string;
    read: ManagedOrderedRuleAction;
    write: ManagedOrderedRuleAction;
    delete: ManagedOrderedRuleAction;
}
export interface ManagedOrderedCommandRule {
    id: string;
    source: ManagedOrderedRuleSource;
    prefix: string[];
    action: ManagedOrderedRuleAction;
    reason?: string;
}
export interface ManagedOrderedNetworkRule {
    id: string;
    source: ManagedOrderedRuleSource;
    domain: string;
    action: ManagedOrderedRuleAction;
}
export interface ManagedOrderedRulesConfig {
    file: {
        presetVersion: number;
        customized: boolean;
        rules: ManagedOrderedFileRule[];
    };
    command: {
        presetVersion: number;
        customized: boolean;
        rules: ManagedOrderedCommandRule[];
    };
    network: {
        presetVersion: number;
        customized: boolean;
        rules: ManagedOrderedNetworkRule[];
    };
}
/**
 * 下发规则校验通过后的规范化结果，按类可选——某类非法/未下发即为 undefined。
 * 不含 presetVersion / customized：那两个字段在 overlay 时由本地基线补齐。
 */
export interface ResolvedManagedOrderedRules {
    file?: ManagedOrderedFileRule[];
    command?: ManagedOrderedCommandRule[];
    network?: ManagedOrderedNetworkRule[];
}
/** HTTP 明文请求拦截托管值，三态对齐 center 的 `RuleAction`。 */
export interface ManagedHttpInterceptConfig {
    remote: ManagedOrderedRuleAction;
    local: ManagedOrderedRuleAction;
}
/** 网络防护托管值，字段名与本地 settings.json 的 `sandbox.network` 一致，可直接叠加。 */
export interface ManagedSandboxNetworkProtection {
    networkStrictMode?: boolean;
    maliciousDomainProtectionEnabled?: boolean;
    httpIntercept?: ManagedHttpInterceptConfig;
}
export interface ResolvedManagedSandboxProtection {
    /**
     * 已去空白、去重的程序名，**尚未按平台规范化**：程序名合法性与 Windows `.exe` 归一
     * 由消费方用 sandbox-cli 的 `normalizeManagedProgramBlacklist` 统一处理，避免两份口径漂移。
     * 空数组 = 企业显式清空名单（Windows 上不再回落默认名单）。
     */
    programBlacklist?: string[];
    aiTempFileCleanup?: boolean;
    /** 文件严格模式（`sandbox.advancedInterceptionEnabled`），仅 Windows 有执行面。 */
    advancedInterceptionEnabled?: boolean;
    /** 只含已下发且合法的字段；无任何字段时为 undefined。 */
    network?: ManagedSandboxNetworkProtection;
}
export interface ManagedOrderedRulesOptions {
    platform?: NodeJS.Platform;
    presetVersion?: number;
}
export declare function isValidManagedRuntimeSecurity(value: unknown): value is RemoteRuntimeSecurity;
export declare function resolveRuntimeSecurityAction(scene: RuntimeSecurityScene, categories: readonly RuntimeSecurityCategory[], matrix: RuntimeSecurityMatrix): Exclude<RuntimeSecurityAction, 'notApplicable'>;
/**
 * 企业矩阵格子是处置上限，不是命中后的唯一动作。
 * 引擎更轻时保持引擎处置，更重时降到格子；认不出的引擎决策按 ignore，避免被抬成拦截。
 */
export declare function downgradeRuntimeSecurityAction(engineDecision: string, ceiling: Exclude<RuntimeSecurityAction, 'notApplicable'>): Exclude<RuntimeSecurityAction, 'notApplicable'>;
/**
 * 把已规范化的托管规则叠加到本地基线上，产出运行时使用的有序规则快照。
 *
 * 逐类替换：下发了哪类就整类换掉（`customized: true`），未下发的类保留本地规则。
 * 规则内容的校验与规范化已在 translateRemoteSecurityCenter 完成，这里只做装配。
 *
 * 结果**只在内存中使用，绝不写回 settings.json**——落盘的 orderedRules 校验器
 * （workbuddy-server 的 pickOrderedRules）只接受 source 为 'preset' | 'user'，
 * 写入 'enterprise' 会让整份配置判为无效并回退迁移。
 */
export declare function toManagedOrderedRules(policy: Pick<ResolvedSecurityCenterPolicy, 'orderedRules'>, current?: ManagedOrderedRulesConfig, options?: ManagedOrderedRulesOptions): ManagedOrderedRulesConfig;
export declare function translateRemoteSecurityCenter(clientSecurity: RemoteClientSecurity | undefined, 
/** 仅影响下发路径规则的规范化（win32 转小写 + 反斜杠归一）；缺省取当前进程平台。 */
options?: {
    platform?: NodeJS.Platform;
}): ResolvedSecurityCenterPolicy;
/** Session VFS 仅在 Windows 与 macOS 上提供原生 overlay 后端（纯函数，浏览器与服务端共用）。 */
export declare function isVirtualizationSupportedPlatform(platform: string | undefined): platform is 'win32' | 'darwin';
/**
 * 统一的跨平台前置判定：UI 入口可见性与灰度默认打开共用同一口径。
 * macOS 额外要求 `MacOSSandboxInterception === true`。
 */
export declare function canEnableVirtualizationOnHost(features: Record<string, unknown> | undefined, platform: string | undefined): boolean;
