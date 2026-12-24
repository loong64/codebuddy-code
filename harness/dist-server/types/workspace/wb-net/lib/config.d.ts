/**
 * 云控参数 store + 热更。
 *
 * 对接 genie 配置中心的方式：**装配层**订阅 ProductManager（configuration /
 * onDidChange），从 `productFeaturesConfig` 提取 `WbNetConfig` 的值交给本
 * 模块——解析/校验（键归一、逐键容错：未知键/畸形键跳过，同批合法键
 * 照常生效）全部在 wb-net 内闭环（{@link parseNetworkParams}，值接受面
 * 单一收敛于 convertValue），
 * 装配层只剩"取值 → 推送"的胶水
 * （本文件不 import product——policy/ 零依赖纪律同源）。参数权威态在
 * C++ 引擎（TS 镜像 store 已随全切清理删除）。
 *
 * 消费联动（全切后）：参数热更经 component.updateNetworkConfig 整批推入
 * 引擎（applyParamsOverride 全量覆写 + H3 探测重跑）；race 窗口仅 client
 * 重建时消费（curl eyeballing 不支持热更，已知残余差异）。
 *
 * 跨进程传递：参数没有跨进程文件——每个进程（main / daemon / CLI / IM /
 * 扩展）各自从**本进程的产品配置**取 `WbNetConfig`，经宿主装配层推入
 * `updateNetworkConfig`。有 ProductManager 的进程订阅 onDidChange 跟随
 * 热更；没有的进程读宿主传下来的产品快照（init 时一次）。独立 cbc 无
 * 产品快照 = 全缺省（wb-net 本就关）。
 */
import { type InfraNetworkParamKey } from './policy/params.js';
/** 云控热更入参（批量——多键合并一次推送，禁单键循环）。值为转换后的值；
 * 形态外的值原样透传（引擎侧按"坏键回缺省值"处理）。 */
export type WbNetConfigUpdate = Partial<Record<InfraNetworkParamKey, unknown>>;
/**
 * 解析云控下发的参数对象为热更批次。
 * - 未知键忽略（前向兼容，warn 日志留痕）
 * - 值按声明类型（INFRA_NETWORK_PARAM_META）转换；形态外的键**原样透传**
 *   （warn 日志留痕，杜绝"客户端无感"的排障盲区）——引擎整批快照语义下
 *   缺键回缺省，畸形值若在此丢弃会被当成"未下发"而复位；透传后引擎按
 *   类型错处理 = 该键回缺省（畸形值本身绝不生效）；同批合法键照常生效。
 * - 非对象入参（undefined = 未下发）→ undefined（调用方跳过，保持当前值）。
 *   对象入参恒产出批次（**空对象也是一批** = 下发但无对应键，引擎全部回
 *   缺省）
 */
export declare function parseNetworkParams(raw: unknown): WbNetConfigUpdate | undefined;
/** 探测地址在云控参数里的键名。 */
export declare const NETWORK_PROBE_ENDPOINT_PARAM_KEY = "network_probe_endpoint";
/**
 * 把云控 `WbNetConfig` 的值拼成待推批次，并写入探测端点
 * `network_probe_endpoint`：只取产品 endpoint（本进程产品配置读取后由装配层
 * 传入；云控不下发该键，但这里不做过滤——云控带了该键时：产品 endpoint 就绪
 * 则被覆盖，未就绪则云控值原样进批次生效）。产品 endpoint 未就绪 / 非 string
 * 时不写键——引擎缺省空，跳过实测，而不是把空串当成「关闭确认」。非对象入参
 * 按空批处理。
 *
 * 每个进程的装配层共用这一份规则（main / daemon / CLI / IM / 扩展）：
 * `packagedEndpoint` 由调用方从本进程产品配置原样传入，trim / 去末尾斜杠
 * 在这里做；非 string（含 undefined = 未就绪）视为没有值。
 */
export declare function resolveNetworkParamsBatch(config: unknown, packagedEndpoint: unknown): Record<string, unknown>;
