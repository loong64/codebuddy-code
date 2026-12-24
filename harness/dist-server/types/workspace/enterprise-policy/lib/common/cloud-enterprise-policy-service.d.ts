export interface CloudEnterprisePolicyRuntimeHttpService {
    get<T = unknown>(url: string, config?: unknown): Promise<T>;
}
export interface CloudEnterprisePolicyRuntimeContext {
    readonly http: CloudEnterprisePolicyRuntimeHttpService;
}
/**
 * 当前登录身份（browser-safe 最小切片）。
 *
 * Web 端没有 daemon 的 AuthenticationManager，由宿主在装配时注入 resolver
 * （`apps/web/agents` 注入 `() => accountService.getAccount()`）。
 */
export interface CloudEnterprisePolicyIdentity {
    uid?: string;
    enterpriseId?: string;
}
export interface CloudEnterprisePolicyServiceOptions {
    context: CloudEnterprisePolicyRuntimeContext;
    /**
     * 解析当前登录身份。返回 `undefined` / 无 `uid` 视为未登录（bypass-anonymous）；
     * 有 `uid` 但无 `enterpriseId` 视为个人账号（bypass-personal）。
     * 缺省时按未登录处理（fail-open 放行，与历史行为一致）。
     */
    resolveIdentity?: () => CloudEnterprisePolicyIdentity | undefined;
}
export interface CloudEnterprisePolicyMemberCustomModelPolicySnapshot {
    allowed: boolean;
    policy_mode: 'all' | 'whitelist' | 'blacklist' | 'disabled';
    reason?: 'DISABLED' | 'NOT_IN_WHITELIST' | 'IN_BLACKLIST' | 'INVALID_MODE';
    source: 'remote' | 'stale-cache' | 'fail-open' | 'bypass-feature-off' | 'bypass-personal' | 'bypass-anonymous' | 'feature-off' | 'capability-missing';
    fetchedAt: number;
}
export interface CloudEnterprisePolicySkillUploadPolicySnapshot {
    allowed: boolean;
    mode: 'all' | 'whitelist' | 'blacklist' | 'disabled';
    max_size_bytes: number;
    require_review: boolean;
    reason?: 'DISABLED' | 'NOT_IN_WHITELIST' | 'IN_BLACKLIST' | 'INVALID_MODE';
    source: 'remote' | 'stale-cache' | 'fail-open' | 'bypass-feature-off' | 'bypass-personal' | 'bypass-anonymous' | 'feature-off' | 'capability-missing';
    fetchedAt: number;
}
export interface CloudEnterprisePolicyCustomConnectorPolicySnapshot {
    allowed: boolean;
    policy_mode: 'all' | 'whitelist' | 'blacklist' | 'disabled';
    reason?: 'DISABLED' | 'NOT_IN_WHITELIST' | 'IN_BLACKLIST' | 'INVALID_MODE';
    source: 'remote' | 'stale-cache' | 'fail-open' | 'bypass-feature-off' | 'bypass-personal' | 'bypass-anonymous' | 'feature-off' | 'capability-missing';
    fetchedAt: number;
}
export interface CloudEnterprisePolicyServiceContract {
    /** Desktop 只读所有者缓存；企业账号尚未拿到策略时为 null，消费方按 allowed=true 兜底。 */
    getSkillUploadPolicy(): Promise<CloudEnterprisePolicySkillUploadPolicySnapshot | null>;
    refreshSkillUploadPolicy(): Promise<CloudEnterprisePolicySkillUploadPolicySnapshot>;
    /** 只读所有者缓存；企业账号尚未拿到策略时为 null，消费方按 allowed=true 兜底。 */
    getMemberCustomModelPolicy(): Promise<CloudEnterprisePolicyMemberCustomModelPolicySnapshot | null>;
    refreshMemberCustomModelPolicy(): Promise<CloudEnterprisePolicyMemberCustomModelPolicySnapshot>;
    /** Desktop 只读所有者缓存；企业账号尚未拿到策略时为 null。 */
    getCustomConnectorPolicy(): Promise<CloudEnterprisePolicyCustomConnectorPolicySnapshot | null>;
    refreshCustomConnectorPolicy(): Promise<CloudEnterprisePolicyCustomConnectorPolicySnapshot>;
}
/**
 * CloudEnterprisePolicyService · Web/浏览器端「企业管控策略」facade 实现。
 *
 * 历史：原实现打 `/console/as/iom/getMemberPolicy`（已下线），长期无人装配。
 * issue #133682 起改造为 Web 端 skill 上传策略的真实数据源，供
 * `apps/web/agents` 注入 `enterprisePolicy` facade，让 agent-ui 的
 * `useSkillUploadPolicy()` 在 Web 上生效（入口显隐 + 点击前 last-mile 校验）。
 *
 * 缓存 / 降级语义对齐 Desktop 的 `EnterpriseSkillUploadPolicyServiceImpl`：
 * - `getSkillUploadPolicy()`：5min TTL 缓存命中直接返回，过期才 fetch；
 * - `refreshSkillUploadPolicy()`：绕缓存强刷（agent-ui hook 每次进入面板都调，
 *   产品要求入口可见性贴近服务端实时状态）；
 * - fetch 失败：有缓存 → `stale-cache`（沿用旧结论，TTL 重置）；无缓存 →
 *   `fail-open` 放行并写 30s 短 TTL（避免每次进面板都反复打挂掉的接口）；
 * - HTTP 401 → 视为未登录 `bypass-anonymous`，不缓存、不算 fail-open；
 * - fetch 超时 1.5s（POLICY_FETCH_TIMEOUT_MS），不阻塞 UI 主流程；
 * - 缓存按 ownerKey 归属，切账号 / 登出后旧账号快照绝不命中。
 *
 * 成员自定义模型 / 自定义连接器策略：Web 端本期不接通（issue #133682 范围外，
 * Web 无本地 models.json / mcp.json 消费场景），四个方法返回
 * `allowed=true` + `capability-missing` 的固定快照，不发请求。
 */
export declare class CloudEnterprisePolicyService implements CloudEnterprisePolicyServiceContract {
    protected readonly http: CloudEnterprisePolicyRuntimeHttpService;
    private readonly resolveIdentity?;
    private skillCache;
    /** 进行中的 fetch（ownerKey 绑定），避免并发期间对同一账号重复发请求。 */
    private pendingFetch;
    constructor(opts: CloudEnterprisePolicyServiceOptions);
    getSkillUploadPolicy(): Promise<CloudEnterprisePolicySkillUploadPolicySnapshot>;
    refreshSkillUploadPolicy(): Promise<CloudEnterprisePolicySkillUploadPolicySnapshot>;
    getMemberCustomModelPolicy(): Promise<CloudEnterprisePolicyMemberCustomModelPolicySnapshot>;
    refreshMemberCustomModelPolicy(): Promise<CloudEnterprisePolicyMemberCustomModelPolicySnapshot>;
    getCustomConnectorPolicy(): Promise<CloudEnterprisePolicyCustomConnectorPolicySnapshot>;
    refreshCustomConnectorPolicy(): Promise<CloudEnterprisePolicyCustomConnectorPolicySnapshot>;
    /** Web 无自定义模型 / 自定义连接器管控场景：恒定放行，source 标记能力缺失以便诊断。 */
    private capabilityMissingSnapshot;
    /**
     * 未登录 / 个人账号短路（不发请求、不写缓存）。
     * 返回 `undefined` 表示应继续走 fetch 流程。
     */
    private resolveBypass;
    private bypassSnapshot;
    private computeOwnerKey;
    private fetchSkillUploadPolicy;
    /** 优先按 `{ code, data }` 信封解包；兼容裸返 `UserCheckApiData`（旧 mock / 联调环境）。 */
    private unwrapEnvelope;
    private writeCache;
}
