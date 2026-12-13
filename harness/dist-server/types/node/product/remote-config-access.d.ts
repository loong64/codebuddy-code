/**
 * 「这一登录态能不能真的拉到云端配置（`/v3/config`）」的唯一判定。
 *
 * 判定有两个消费者，必须始终一致：
 * - `CloudPreProductProvider`：决定要不要下发 `config.disabled`；
 * - `AgentManagerImpl.awaitColdStartCatalog`：决定冷启动握手要不要等云端目录。
 * 各写一份时，只要一处漏改就会出现「provider 认定拉不到（每轮 `config-disabled`，终态信号
 * 永不 resolve）、握手却一直在等」的组合，也就是 #180878 P1：这类登录态每次冷启动固定等满
 * `COLD_START_CATALOG_BUDGET_MS`。
 *
 * 不放进 `@genie/product`：前缀白名单描述的是 APISIX 网关对 client API key 的识别规则，
 * 属于 CLI 侧知识；两个消费者也都在本包内，没必要动共享包。
 */
/** 判定只读登录态投影里的这两个字段。 */
export interface RemoteConfigAuth {
    accessToken?: string;
    tokenType?: string;
}
/**
 * 本轮登录态是否可能真的请求到 `/v3/config`。
 *
 * 返回 `false` 有两条互不相同的原因：
 * - 没有 accessToken：登录态还没恢复。登录完成后还会补一轮带云端目录的 sync，所以
 *   「等待」本身有意义；
 * - ApiKey 前缀不在白名单：网关认不出企业身份，后端不会按身份返回配置，本进程内每一轮
 *   都下发 `config.disabled=true`，不会再有云端目录，「等待」只会白等。
 *
 * 对「现在能不能等到云端目录」这个问题，两种原因答案都是不能，冷启动握手据此直接放行。
 */
export declare function isRemoteConfigLoadable(auth?: RemoteConfigAuth): boolean;
