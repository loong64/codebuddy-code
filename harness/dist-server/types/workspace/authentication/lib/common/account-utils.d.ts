import { normalizeWecomStatus } from '../../../core/lib/common/wecom-status.mjs';
import { type Account } from './authentication-protocol.js';
export { normalizeWecomStatus };
/** 后端历史上同时存在 camelCase 与 snake_case 两种头像字段。 */
type AccountAvatarPayload = Account & {
    avatar_url?: string;
};
export interface AccountSnapshot {
    /** IDE 中可切换的账号，保持既有 pluginEnabled 过滤语义。 */
    accounts: Account[];
    /** console/accounts 返回的完整账号列表，是头像等账号元数据的权威来源。 */
    allAccounts: Account[];
}
/** WorkBuddy 各发行版统一使用 workbuddy、workbuddy-ai、workbuddy-custom 等认证平台标识。 */
export declare function isWorkbuddyAuthenticationPlatform(platform: string | undefined): boolean;
/** 统一账号头像字段，并把空白字符串视为无头像。 */
export declare function normalizeAccountAvatar(account: AccountAvatarPayload): Account;
/**
 * 将 console/accounts 的一次响应拆成“完整快照”和“IDE 可切换列表”。
 *
 * pluginEnabled 只描述 IDE 插件可用性，不能用于丢弃 WorkBuddy 当前账号的头像等元数据。
 */
export declare function createAccountSnapshot(accounts: AccountAvatarPayload[]): AccountSnapshot;
/**
 * `mergeCurrentAccountDetails` 的可选参数。
 */
export interface MergeCurrentAccountDetailsOptions {
    /**
     * 当 `/console/accounts` 里 matched entry 缺 avatarUrl 时，是否回退到入参 `account`
     * 自带的 avatarUrl。
     *
     * - `true`（默认，向下兼容）：同一 session 期间的 refresh 兜底路径。/console/accounts
     *   偶尔返回不含头像的条目时保留旧头像，避免闪成默认头像。
     * - `false`：新登录 / 切账号场景。此时入参 `account` 是"新身份"，但历史 session
     *   文件里的 `account.avatarUrl` 可能仍带上一段身份的头像 URL（Issue #94790：
     *   5.4.0 → 5.3.14 → 5.4.0 跨版本降级再升级时，session 落盘的 uid/nickname 已跟
     *   进新账号，但 avatarUrl 是历史遗留）。此时**必须**放弃 session 里的 avatarUrl，
     *   直接用 accounts 列表返回的值（可能为 undefined，让 UI 显示默认头像），
     *   避免"新身份 + 旧头像"的错位组合。
     */
    preserveSessionAvatar?: boolean;
}
/**
 * 用账号列表中的完整信息补齐登录接口返回的当前账号。
 *
 * 同一用户可能同时拥有个人与企业账号：优先精确匹配账号身份；仅当登录接口缺少
 * enterpriseId 时，才使用账号列表中唯一的同类型 lastLogin 项补齐，避免跨账号串数据。
 */
export declare function mergeCurrentAccountDetails(account: Account, accounts: Account[], options?: MergeCurrentAccountDetailsOptions): Account;
/**
 * 判断账号是否为个人账号。
 *
 * 仅以账号类型为准，不用 enterpriseId 反推，避免 unknown/legacy account 被误判。
 */
export declare function isPersonalAccount(account?: Pick<Account, 'type'>): boolean;
/**
 * 判断账号是否属于「个人版」这一**商业化版本**（个人版 + 个人版已订阅 Pro）。
 *
 * 与 {@link isPersonalAccount} 的区别，调用前请先确认要哪一个：
 * - `isPersonalAccount`：严格的类型判定，只认 `type === 'personal'`，用于需要区分
 *   「免费个人版」与其它一切档位的场景（如 IOA 请求头是否补默认企业 ID）。
 * - `isPersonalEditionAccount`（本函数）：版本归属判定，把 `pro`（「个人版已订阅 Pro」，
 *   见 agent-provider `types.ts` 的 Edition 注释）也算进个人版，用于「个人版专属功能」
 *   门禁——把付费个人用户挡在个人版功能外不符合产品预期。
 *
 * 判定采用**反向排除**而非 type 白名单，原因是 `Account.type` 在协议层仅声明为 `string`，
 * 完全透传后端 `/console/accounts`，前端不做任何映射校正：
 * - 历史上出现过空串 type，白名单写法会把付费账号整块漏掉（见 agent-provider
 *   `backend-provider.ts:getEditionDisplayType` 的同款踩坑注释）；反向排除对未知值
 *   降级为「个人版」，与该处「其余（含 type 为空串 / 未知值）按个人账号推导」一致。
 * - `enterpriseId` 非空一律视为企业租户：它是 enterprise-policy 包区分
 *   personal / enterprise 的唯一依据（`bypass-personal` 语义），也是现有 4 处
 *   `isPersonalAccount()` 调用统一叠加 `&& !enterpriseId` 的原因。这样即便后端返回
 *   `type=personal` + 非空 enterpriseId（IOA 个人账号即属此类），也不会误放行。
 *
 * **未登录（`account` 为空）返回 `false`**：此时无从判断版本归属，不能因为「查不到企业
 * 特征」就当成个人版放行个人版专属能力。这与上面对「已登录但 type 未知」降级为个人版
 * 是两件事——后者至少确认了不是企业租户。
 */
export declare function isPersonalEditionAccount(account?: Pick<Account, 'type' | 'enterpriseId'>): boolean;
