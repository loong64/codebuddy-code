import { Logger } from '@celljs/core';
import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { ProductConfiguration, ProductProvider, ProductProviderContext } from '../../workspace/product/lib/common/index.js';
/**
 * 判断是否禁用远端配置
 */
export declare class CloudPreProductProvider implements ProductProvider {
    priority: number;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly logger: Logger;
    /**
     * 上一次补拉时的账号身份键，用于判断「是否换了账号」。
     *
     * 不能用 accessToken 做键：token 刷新时它也会变，会把启动期变成同步风暴。
     * 用 `account.uid`——切号时变、刷新时不变，正好是需要的语义。
     * 登出（或判定为不加载远端）时重置为 undefined，这样重新登录同一账号仍会补拉：
     * 登出期间云端配置缓存可能已被清理，沿用旧结论不安全。
     *
     * `account` 缺失（如 CODEBUDDY_API_KEY 环境变量登录态）时退化为固定占位键，
     * 语义回到「整个进程只补一轮」，与本字段引入前的行为一致。
     */
    protected lastSyncedAccountKey: string | undefined;
    /** account 尚未就绪时的占位键，见 {@link lastSyncedAccountKey} */
    protected static readonly NO_ACCOUNT_KEY = "<no-account>";
    /**
     * `ProductManager` 在 `@PostConstruct` 里立刻 `sync()` 一次（见 product-manager.ts 的
     * `doInit`），这一轮跑在登录态恢复**之前**——实测差 67ms。此时本 provider 读不到
     * accessToken，只能判定「未登录」并下发 `disabled=true`，`/v3/config` 一次都不会发，
     * 模型列表退化成打包内置的旧清单（缺 GLM-5.3 / Opus-5）。
     *
     * 首轮**不能**改成 await 登录态：`provide()` 跑在 sync 链路上，在此阻塞会卡住整条
     * sync，首屏 UI 一起被拖慢（同款结论见 api-key-helper-product-provider.ts 的
     * `executeHelperScript` 注释）。因此沿用仓库既有范式：首轮照跑不阻塞，登录态就绪后
     * 由订阅回调补一轮 `sync(true)`。
     *
     * 与 `ModelsProductProvider` 的订阅**不可互相替代**：那边等的是 `enterpriseId`，
     * 这边等的是 `accessToken`，两者就绪时机不同。现网日志里 enterpriseId 的 sync 已经
     * 触发过，但云端配置依旧没拉到，正是二者不等价的直接证据。两处都触发时由
     * `ProductManager.sync` 的 singleflight 合并成一轮，不会重复请求。
     */
    protected init(): void;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
    /**
     * 当返回disabled为true时，会禁用远端配置(不再请求/v3/config)
     * @returns 加载远端配置策略
     */
    protected disabledConfig(): ProductConfiguration;
    /**
     * 放行裁决。**必须显式下发 `false`，不能返回 `{}`**（#129839）。
     *
     * `config.disabled` 的历史语义是「打包/部署期的静态开关」——它与 `config.url` /
     * `refreshInterval` 同属 `RemoteConfiguration`，由内置 product.json 声明、进程内
     * 不变。那个前提下「没人写就是允许」的单向否决语义是成立的，放行不需要表态。
     *
     * 但本 provider 早已把裁决依据换成了**登录态**（异步、启动期会从"未登录"翻转到
     * "已登录"），而 `ProductManager.doSync` 又以上一轮的 `_stableConfiguration` 作为
     * 本轮合并基线。两者叠加后，"沉默即放行"不再成立：
     *
     *   第 1 轮 登录态未恢复 → 下发 disabled=true → 写进 _stableConfiguration
     *   第 2 轮 登录补拉，若返回 {} → 深合并删不掉基线里的 true → CloudProductProvider
     *           仍然 skip，/model 回落打包内置旧清单，且要等第 3 轮（偶发）才自愈
     *
     * 现网慢环境（容器无 keychain，凭据读取 210~327ms vs 首轮裁决 ~176ms）100% 命中。
     * 因此放行必须是可覆盖的显式值。深合并只改这一个键，`config` 下的 url /
     * refreshInterval / channelBranding 等兄弟字段不受影响。
     */
    protected enabledConfig(): ProductConfiguration;
}
