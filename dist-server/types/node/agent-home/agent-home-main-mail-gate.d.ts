/**
 * 主邮箱投递门槛：**投给"人在场的那个会话"**，而不是"谁先 tick 谁拿"。
 *
 * 背景（2026-09-18 本机实测）：同事 20:14 写给主 Agent 的汇报在盘上躺了 1h43m（此前没有
 * 主会话在跑）。用户 21:57 起一个**全新**终端想干别的，会话一出生就是 idle → 信被立刻
 * 投进来并跑了一轮：开场被占，还白烧 ≈37k prompt tokens。同一个 HOME 下开 10 个主会话时，
 * 谁先 idle 谁认领，跟"哪个会话跟这封信相关"毫无关系。
 *
 * 三条判据（顺序即优先级，**都只是"暂不投"**：信留在盘上走 `.retry` 退避，不删不丢）：
 *
 * 0. **有地址就按地址**：信带 `targetSessionId`（同事发起这件事时所在的会话）时，
 *    不是那个会话就 `hold-targeted-session`；是它就直接投 —— 下面两条是给**没地址**的信
 *    用的启发式，地址命中时让位。时效（第 3 条）对两者一视同仁。
 * 1. `hold-no-user-turn`：会话里得有**用户自己的发言**（`isExternalUserPromptItem`，
 *    同事/频道信封、compact 内部消息都不算）。全新会话 / 刚 --resume 还没开口的会话，
 *    开场不被同事汇报占掉。
 * 2. `hold-other-session`：主邮箱旁的活跃会话指针（最近有用户发言的会话）指向**另一个**
 *    仍然新鲜的会话时，本会话不抢 —— 信最终投给"用户真正在用的那个"。
 * 3. `hold-stale`：信龄超过 `MAIN_MAIL_STALE_MS` 的旧信，要求用户最后一条发言**晚于**
 *    这封信落盘 —— 旧汇报不主动拉人干活，等用户开口时随那一轮进来。
 *
 * 判据 1 + 3 合起来就是"路由"：谁在说话，信就投给谁；没人说话就等着。
 */
import { type Session } from '../../vendor/cbc-core/node/index.js';
/** 信龄超过它算"旧信"：不主动起一轮，等用户下一次开口。 */
export declare const MAIN_MAIL_STALE_MS: number;
/** 活跃会话指针的保鲜期：过期后不再拦别的会话（用户可能已经关掉那个窗口）。 */
export declare const MAIN_MAIL_ACTIVE_SESSION_TTL_MS: number;
/**
 * 收件地址的保鲜期：主会话随窗口生灭，地址指向的会话可能早就没了。
 * 过期就**丢掉地址**按启发式投 —— 否则这封信永远等不到人（另外三条判据都有解除条件，
 * 只有"地址不在本会话"没有，评审点出的死信风险）。
 */
export declare const MAIN_MAIL_TARGET_TTL_MS: number;
/**
 * 信的最长寿命：超过它就**不再投给任何会话**，移进 `.expired/` 留档。
 *
 * 2026-11-26 实发：`.retry/` 里积压 1693 封 7~31 天前的回执（地址指向早已关掉的会话），
 * 地址过期后落到启发式分支，`hold-stale` 只要求「用户最后一条发言晚于信」——用户在新会话里
 * 一开口，这条恒真，1187 封历史信被一次 backlog-drain 灌进当前会话（单轮 668k prompt）。
 * 「旧信等用户开口随那一轮进来」只对几小时内的信成立；几天前的回执对现在的会话没有意义。
 */
export declare const MAIN_MAIL_MAX_AGE_MS: number;
export interface SessionUserPromptActivity {
    /** 用户自己发过几条（信封 / 内部消息不算）。 */
    count: number;
    /** 最后一条**能定时间**的用户发言（ms）。定不出来 = undefined。 */
    at?: number;
}
/**
 * 条目 id 是 uuidv7（`InputItemUtils.createUserMessage` 与会话落盘记录都是），
 * 前 48 位就是毫秒时间戳 —— 条目本身不带 timestamp，这是唯一能定时间的地方。
 */
export declare function msFromUuidV7(id: unknown): number | undefined;
export declare function sessionUserPromptActivity(session: Session | undefined): SessionUserPromptActivity;
export type MainMailGateVerdict = 'deliver'
/** 信绑定了另一个 Agent Home 主身份，不能被当前默认主 Agent 消费。 */
 | 'hold-origin-main-agent'
/** 信有收件地址（targetSessionId），但不是本会话。 */
 | 'hold-targeted-session' | 'hold-no-user-turn' | 'hold-other-session' | 'hold-stale'
/** 信龄超过 MAIN_MAIL_MAX_AGE_MS：不投，出队留档（`.expired/`）。 */
 | 'expire';
export declare function decideMainMailDelivery(input: {
    /** 这封信落盘时间（文件名前缀）；解析不出来时调用方传 now（当新信）。 */
    mailAt: number;
    sessionId: string;
    user: SessionUserPromptActivity;
    activeSession?: {
        sessionId: string;
        at: number;
    } | undefined;
    /**
     * 收件会话（可选）：同事发起这件事时所在的会话。有地址就按地址投 ——
     * "不抢别的会话 / 要有用户发言" 那两条是给**没地址**的信用的启发式，地址命中时让位。
     */
    targetSessionId?: string | undefined;
    /** 绑定的 Agent Home 主身份；缺省代表 legacy/unbound mail。 */
    originMainAgentId?: string | undefined;
    /** 当前会话解析出的 Agent Home 主身份。 */
    mainAgentId?: string | undefined;
    /**
     * An explicit durable rebind has authorized this live replacement
     * session. The delivery identity remains the original outbox/correlation
     * tuple; this flag only bypasses the stale target-session hold.
     */
    reboundSession?: boolean | undefined;
    /** A different live session owns an already-authorized rebind. */
    reboundAway?: boolean | undefined;
    now: number;
}): MainMailGateVerdict;
/**
 * 从文件名取"信落盘时间"。三种形态都要认：
 * - 待取队列：`<enqueuedAt>-<pid>-<seq>.json`
 * - 认领后（旧标记）：`<claimedAt>-p<pid>-<enqueuedAt>-<pid>-<seq>.json`
 * - 认领后（v2 标记）：`<claimedAt>-p<pid>-v2-<identityToken>-<enqueuedAt>-<pid>-<seq>.json`
 *   identityToken 无 `-`（base64url 的 `-` 已映射为 `~`），故 `-` 分隔无歧义。
 *
 * 解析不出来（手工落盘 / 老数据 / effect- 稳定文件名）→ undefined，调用方当新信处理（宁可投，不因为文件名怪就扣信）。
 */
export declare function mailEnqueuedAt(fileName: string): number | undefined;
