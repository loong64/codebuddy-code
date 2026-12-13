/**
 * 「AI资产安全」企业策略下发契约（issue #119590）。
 *
 * 放在 @genie/product 以便 workbuddy-server（daemon）与渲染层共用同一真值来源，
 * 与 security-center.ts 的定位一致。
 *
 * ⚠️ 本分区刻意挂在 /v3/config **顶层**（与 productFeatures / clientSecurity 同级），
 * 不进 `clientSecurity.config`。原因是 `translateRemoteSecurityCenter` 的 `managed`
 * 判定是「分区 key 存在即 true」的白名单（`'sandbox' in config || ...`），而
 * `assertNotManaged` 是分区盲的——只看全局 `policy.managed`。若把本分区塞进
 * clientSecurity，只想禁高风险技能的企业会连带把沙箱 / 网络 / 命令 / 文件 /
 * 工具管控 / 敏感保护 / 实验功能共 6 处写入全部锁死，整个安全中心设置页置灰并
 * 显示托管 banner。顶层方案对既有托管链路零影响。
 *
 * 对应 Admin 侧独立接口 `GET/PUT /console/enterprises/:eid/ai-asset-security/config`
 * （不是 client-security/policies —— 后者是按部门/成员 scope + 优先级的多策略模型，
 * 与本策略「全局生效」的诉求不符）。
 */
/** /v3/config 顶层下发的「AI资产安全」企业策略。全局生效，不按成员/部门划分。 */
export interface RemoteAiAssetSecurity {
    /**
     * 客户端是否禁止安装高风险技能。
     *
     * **缺省 / 非 `true` 一律视为不禁止**，维持现网原生体验，企业主动开启才管控。
     */
    forbidHighRiskSkillInstall?: boolean;
    /**
     * Admin 侧记录版本号（每次变更自增）。
     *
     * ⚠️ 不是 schema 版本，端侧**不消费、不做兼容判定**——仅在排障时用于和
     * 管理台快照比对。见 admin `services/aiAssetSecurity/types.ts`。
     */
    version?: number;
}
/**
 * 解析「是否禁止安装高风险技能」。
 *
 * **只有显式 `true` 才禁止**：对齐 `dataSecurity.deleteProtection` 的 `=== true`
 * 口径，而非 `runtime` / `sensitiveProtection` 的 `!== false`。本策略的 false 是
 * 「无管控」那一端，缺省 / 脏值必须回落到「不禁止」，否则未配置的企业会被误管控。
 *
 * 失败兜底同样是 `false`（fail-open），与 Admin 侧读失败兜底口径一致：兜底成 true
 * 会让用户以为企业开了管控（实际没开），比兜底成 false 危险得多。
 */
export declare function resolveForbidHighRiskSkillInstall(product: unknown): boolean;
