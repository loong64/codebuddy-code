import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { SWITCH_ROW_KEY } from '../../workspace/sandbox-cli/lib/common/dlp-enable.js';
import { type WbdlpSwitchRow, type WbdlpSwitchStateStore } from '../../workspace/sandbox-cli/lib/node/center/wbdlp-switch-state-store.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { WbdlpSwitchStateReader } from './sensitive-content-protocol';
export { SWITCH_ROW_KEY };
export type { WbdlpSwitchRow };
/** 开关读取正缓存兜底有效期（毫秒）；文件变化监听（见共享 store）会主动失效并刷新缓存。 */
export declare const SWITCH_CACHE_TTL_MS = 30000;
/** 缺库/非锁失败的负缓存有效期（毫秒）。 */
export declare const SWITCH_NEGATIVE_CACHE_TTL_MS = 10000;
/**
 * 企业 DLP 场景开关读取实现。
 *
 * 判定链：
 *  1. 若已登录（`account` 存在），**绝不回退读 `process.env` / 会话透传身份**，直接按 `isEnterpriseDlpAccount(account)`
 *     判定，彻底阻断非标准个人账号误读环境变量残留企业身份；仅当 `account === undefined`（共享 cbc /
 *     独立子进程未下发认证会话）时，才按「会话透传身份（`sessionIdentity`）→ spawn 注入的
 *     `SANDBOX_CENTER_ENTERPRISE_ID` + `SANDBOX_CENTER_UID`」两级回退；
 *  2. 若 ProductManager 当前配置已明确标明 `productFeatures.EnableDlp === false`，直接短路返回 `false`，零读库；
 *  3. 开关行读取委托共享 `WbdlpSwitchStateStore`：在独立 worker 线程异步读
 *     `<configDir>/security/<uid>/wbdlp.sqlite` 的 `WbDlp.switch.state`（不阻塞主线程事件循环），
 *     文件变化（策略落库）会主动失效并刷新缓存；
 *     - 遇 `SQLITE_BUSY` 且同一 uid 上次缓存为激活态（`enforced === true`）时保留强制态，禁止瞬时锁竞争 fail-open；
 *     - 缺库等非锁失败写入短期负缓存（10s），避免未启用 DLP 的企业用户高频读库抛异常。
 */
export declare class WbdlpSwitchStateReaderImpl implements WbdlpSwitchStateReader {
    protected readonly authenticationManager?: AuthenticationManager;
    protected readonly productManager?: ProductManager;
    protected readonly logger?: Logger;
    /** 与 Server 侧（安全中心）共用的开关读取存储实现（按 dbPath 缓存 + 文件变化主动刷新）。 */
    protected readonly switchStore: WbdlpSwitchStateStore;
    private lastWarnAtMs;
    private lastIdentityLogAtMs;
    isEnterpriseDlpSwitchOn(request?: {
        signal?: AbortSignal;
        sessionIdentity?: {
            uid?: string;
            enterpriseId?: string;
        };
    }): Promise<boolean>;
    /**
     * 记录 account 空时的企业身份来源决策（限流 info，30s 间隔）。
     *
     * 这是「fullAccess / 共享 cbc 会话为什么（不）脱敏」的首要排查点：`sessionIdentity`
     * 命中说明会话透传身份生效、`env` 说明走 spawn 注入兜底、`none` 说明两级回退均失败
     * （此情形下企业强制必然失效，fullAccess 会话会跳过敏感策略）。account 存在时不调用，
     * 避免 Desktop 正常路径刷屏。
     */
    private logIdentityDecision;
}
