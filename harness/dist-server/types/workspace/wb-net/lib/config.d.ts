/**
 * 云控参数 store + 热更。
 *
 * 对接 genie 配置中心的方式：**装配层**订阅 ProductManager（configuration /
 * onDidChange），从 `productFeaturesConfig` 提取 `WbNetConfig` 的值交给本
 * 模块——解析/校验（键归一、未知键忽略、值形态预筛、类型转换整批拒）全部
 * 在 wb-net 内闭环（{@link parseNetworkParams} +
 * {@link normalizeNetworkParamsUpdate}，值接受面单一收敛于 convertValue），
 * 装配层只剩"取值 → 推送"的胶水
 * （本文件不 import product——policy/ 零依赖纪律同源）。参数权威态在
 * C++ 引擎（TS 镜像 store 已随全切清理删除）。
 *
 * 消费联动（全切后）：参数热更经 component.updateNetworkConfig 整批推入
 * 引擎（applyParamsOverride 全量覆写 + H3 探测重跑）；race 窗口仅 client
 * 重建时消费（curl eyeballing 不支持热更，已知残余差异）。
 *
 * 跨进程传递（env 快照）：daemon spawn 的 agent 子进程（sidecar / prewarm /
 * CBC）无 ProductManager，参数经 env 传递——daemon 侧装配层把**云控原始参数
 * 对象** `JSON.stringify` 后写入 `WBNET_PARAMS`；**子进程宿主装配
 * 层**在 init 成功后 `JSON.parse` 该值经 `updateNetworkConfig` 推入（与热更
 * 同入口同语义——全有或全无；单一入口收敛后，原 init 启动参数通道与
 * `parseParamsFromEnv` 宽松逐键语义已删）。与开关 `WBNET_CLI`
 * 同通道（进程代快照，重启生效；独立 cbc 无 env = wb-net 本就关）。
 */
import { type InfraNetworkParamKey } from './policy/params.js';
type ParamValue = string | number | boolean | readonly string[];
/** 云控热更入参（批量——多键合并一次推送，禁单键循环）。 */
export type WbNetConfigUpdate = Partial<Record<InfraNetworkParamKey, ParamValue>>;
/**
 * 云控参数热更批次归一（全有或全无）。
 *
 * 逐键按 INFRA_NETWORK_PARAM_META 声明类型转换（'true'/'false' → boolean；
 * 数字串 → number；'a,b' → string[]；原类型直通），任一键未知/转换失败 →
 * **整批拒绝**（undefined，杜绝引擎半新半旧的中间态）+ warn 日志；全部
 * 有效 → 返回转换后的完整批次。热更管线（component.updateNetworkConfig）
 * 消费后整批推入引擎（权威侧）——env 初值（子进程装配层）同走本管线
 * （单一入口收敛）。
 */
export declare function normalizeNetworkParamsUpdate(update: WbNetConfigUpdate): WbNetConfigUpdate | undefined;
/**
 * 解析云控下发的参数对象为热更批次。
 * - 未知键忽略（前向兼容）
 * - 值按声明类型（INFRA_NETWORK_PARAM_META）转换并筛除：形态外的键**丢弃**
 *   （数字键的空串/布尔、boolean 键的非 'true'/'false' 串、string[] 键的
 *   混型数组等）——不进批次、不触发归一层整批拒收，同批合法键照常生效
 *   （warn 日志留痕，杜绝"客户端无感"的排障盲区）；批次内为**已转换值**
 *   （convertValue 幂等——归一层直通）
 * - 非对象入参（undefined = 未下发）或无有效键 → undefined（调用方静默跳过）
 */
export declare function parseNetworkParams(raw: unknown): WbNetConfigUpdate | undefined;
/** env 键名（与开关 WBNET_CLI 同通道；值 = 云控原始参数对象的 JSON 串）。 */
export declare const WBNET_PARAMS_ENV_KEY = "WBNET_PARAMS";
export {};
