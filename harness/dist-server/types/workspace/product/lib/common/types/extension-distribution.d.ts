/**
 * Extension 远程分发门禁（issue #125146）。
 *
 * 放在 @genie/product 以便 workbuddy-extensions（分发 runtime）与 workbuddy-desktop
 * （配置装配层）共用同一真值来源，与 ai-asset-security.ts 的定位一致。
 *
 * ⚠️ 本分区刻意挂在 /v3/config **顶层**（与 productFeatures / clientSecurity 同级），
 * 是一个**通用**机制：不为任何单个插件设计，未来任意内置 Extension 都可以复用同一个
 * `gates` map 做「按企业/用户控制是否下载」，不需要新增配置结构。
 *
 * 语义：
 * - `gates[id] === false` → 门禁显式关闭，不下载/不保留该 Extension。
 * - `gates[id] === true` 或 **id 不在 map 里** → 放行（不影响其他 Extension）。
 *
 * 按企业/用户定向完全由远端（Unleash / /v3/config）决定返回给当前调用者的 `gates`
 * 内容，客户端不感知任何身份维度——这与 `resolveForbidHighRiskSkillInstall` 的
 * 「分区盲」设计原则一致：解析函数只认字段形状，不掺杂定向逻辑。
 *
 * 合并语义依赖 `productMerger` 的深度合并（对象逐 key 递归，远端只提部分 key 时
 * 本地其余 key 原样保留）：
 * - 本地 Provider 链里给需要门禁的 Extension id 设默认 `false`，远端只需对目标
 *   企业/用户返回 `{ extensionDistribution: { gates: { <id>: true } } }`，不需要为
 *   其他人显式下发 `false`。
 * - 本地默认值必须放进基础 Provider 链（不能只放环境覆盖文件）：daemon/CLI 侧另有
 *   一条按顶层 key 整体替换（非深度合并）的解析路径，放环境文件会在那条路径上被
 *   整体吃掉。
 * - 不能通过 TAB 实验 overlay 下发这个翻转：实验 overlay 只做一层浅合并，会把
 *   整个 `gates` 对象替换掉，连带清空其他 Extension 的默认值。必须走 `/v3/config`
 *   远程 overlay。
 */
/** /v3/config 顶层下发的 Extension 远程分发门禁。 */
export interface RemoteExtensionDistribution {
    /**
     * key 为 Extension id（如 `"workspace-report"`）。
     *
     * `false` = 显式关闭（不下载/不保留）；`true` 或缺省 = 放行。
     */
    gates?: Record<string, boolean>;
}
/**
 * 解析某个 Extension id 当前是否被允许分发（下载/保留）。
 *
 * **缺省 / 脏值一律放行**：这是一个 fail-open 的分发门禁，不是安全边界——没有命中
 * 任何规则的 Extension 不受影响，维持原有行为。只有显式 `false` 才会被拦截，对齐
 * 字面语义「未配置 = 不关心这个 id」。
 *
 * 非法 `id`（不匹配 `EXTENSION_ID_PATTERN`）视为无法判定，同样放行——调用方应保证
 * 传入的 id 已经过 Catalog 自身的签名/格式校验，这里只是防御性兜底。
 */
export declare function resolveExtensionDistributionGate(product: unknown, id: string): boolean;
