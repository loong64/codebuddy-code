/**
 * policy/ — 云控参数层（全切决策 + 死码清理）。
 *
 * 状态机策略（降级引擎 / H3 探测 / DNS 容灾 / 竞速）全部在 C++ 引擎
 * （native/engine/src/policy/——fixture JSON 双端对拍资产保留在
 * __fixtures__/，engine ctest 消费）。TS 侧仅保留：
 * - `params`：云控参数键/解析（component.updateNetworkConfig 消费）
 *
 * 硬纪律（沿袭）：本目录禁止 import `@genie/*`、`src/executor/*`；
 * 策略输入用中立错误区间（`../errors` 的 ConnectionErrCode）。
 */
export * from './params.js';
