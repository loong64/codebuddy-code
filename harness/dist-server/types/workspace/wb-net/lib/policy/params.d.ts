/**
 * 云控参数表（18 键）。
 *
 * 键名 = `productFeaturesConfig.WbNetConfig` 值内部的裸键名（snake_case）：
 * 基础 13 键 + `httpdns_*` 两键扩展（HttpDNS token/服务 IP 云控化以支持热切换）
 * + failover 1 键（灾备服务器表）+ `network_probe_endpoint` 1 键（v26 断网
 * 确认 TCP 探测端点；不由云控下发，装配层注入产品 endpoint，库内缺省空）
 * + `network_monitor_enable_switch` 1 键（v26 网络感知总开关，缺省开）。
 * （元宝 DTMP 的 `infra.network.*` 是 productFeatures 层的外层承载键名，
 * 与值内部 key 无关。）
 *
 * ## 单位纪律（重要）
 *
 * `_duration` 键保留云控下发单位**原样**——云控值直接可比、对账零换算；
 * JSDoc 标注单位，消费处自行换算：
 * - `http_quic_decide_degrade_interval_duration`：毫秒
 * - `http_quic_degrade_min_duration` / `http_quic_degrade_max_time_duration` /
 *   `http_quic_min_detect_interval_duration`：秒
 * - `http_x_race_delay_duration`：毫秒
 *
 * ## 特殊默认值
 *
 * - `http_quic_enable_switch`：默认 **false**（H3 默认关，行为与纯 H2 栈
 *   完全一致）。
 * - `http_quic_detect_url_switch`：默认 **''**（空 = H3 探测整体禁用；必须
 *   使用 genie 自有端点，由云控/装配层下发）。
 * - `network_probe_endpoint`：默认 **''**（连通性验证探测端点。各渠道
 *   打包的产品 endpoint 不同，缺省由装配层注入打包 endpoint；
     云控不下发该键（带了且产品 endpoint 未就绪时云控值生效，装配层不过滤）。只在系统报断网后 3s 探
 *   一次，探通即把对外连通改回通；空 = 不探）。
 * - `network_monitor_enable_switch`：默认 **true**（网络感知总开关：事件源
 *   /级联/断网短路/事件通知；false = 感知面整体旁路，行为等同特性引入前；
 *   云控热更即时生效）。
 * - `http_quic_block_quic_paths_list`：默认 **[]**（源缺省含元宝云控自举
 *   path `api/v3/config/appCoreConfig`，genie 宿主无此接口，属无效照搬；
 *   wb-net 是库，宿主自举保护 path 由装配层/云控按需下发）。
 */
/** 18 键字面量联合。 */
export declare const INFRA_NETWORK_PARAM_KEYS: readonly ['http_quic_enable_switch', 'block_quic_hosts_list', 'http_quic_block_quic_paths_list', 'http_quic_max_fail_times_switch', 'http_quic_decide_degrade_interval_duration', 'http_quic_degrade_min_duration', 'http_quic_degrade_max_time_duration', 'http_quic_enable_upgrade_switch', 'http_quic_min_detect_interval_duration', 'http_quic_detect_url_switch', 'network_probe_endpoint', 'network_monitor_enable_switch', 'http_quic_degrade_http_status_switch', 'http_x_race_switch', 'http_x_race_delay_duration', 'httpdns_service_ips', 'httpdns_token', 'failover_request_address_list'];
export type InfraNetworkParamKey = typeof INFRA_NETWORK_PARAM_KEYS[number];
/** 强类型参数表（类型即文档：每键注释默认值与单位）。 */
export interface InfraNetworkParams {
    /** QUIC 总开关。默认 false（H3 默认关，见文件头）。 */
    'http_quic_enable_switch': boolean;
    /** 禁 QUIC 域名黑名单。默认 []。 */
    'block_quic_hosts_list': readonly string[];
    /** 禁 QUIC path 黑名单（段级通配 *）。默认 []（修正③：源缺省的元宝自举 path 不适用 genie 宿主，由装配层按需下发）。 */
    'http_quic_block_quic_paths_list': readonly string[];
    /** 同键连续失败阈值，达阈值进预降级。默认 2。 */
    'http_quic_max_fail_times_switch': number;
    /** 预降级决策窗口。默认 30000（毫秒）。 */
    'http_quic_decide_degrade_interval_duration': number;
    /** 降级最短时长（退避起点）。默认 300（秒）。 */
    'http_quic_degrade_min_duration': number;
    /** 降级/探测退避上限。默认 86400（秒，24h）。 */
    'http_quic_degrade_max_time_duration': number;
    /** 降级后允许探测并升级。默认 true。 */
    'http_quic_enable_upgrade_switch': boolean;
    /** 探测间隔起点（指数递增）。默认 150（秒）。 */
    'http_quic_min_detect_interval_duration': number;
    /** H3 探测端点。默认 ''（空 = H3 探测禁用；须由云控/装配层下发自有端点，严禁 H3 端点入默认值）。 */
    'http_quic_detect_url_switch': string;
    /** 连通性验证探测端点（v26）：系统报断网后 3s 探一次，探通即改回连通。库内缺省空；装配层注入产品 endpoint。空 = 尚未注入，不探。 */
    'network_probe_endpoint': string;
    /** 网络感知总开关（v26）。默认 true；false = 感知面整体旁路（行为等同特性引入前）；热更即时生效。 */
    'network_monitor_enable_switch': boolean;
    /** 4xx/5xx 是否计入失败。默认 false。 */
    'http_quic_degrade_http_status_switch': boolean;
    /** QUIC/TCP 竞速开关。默认 true。 */
    'http_x_race_switch': boolean;
    /** 竞速 QUIC 独占窗口。默认 1000（毫秒）。 */
    'http_x_race_delay_duration': number;
    /**
     * HttpDNS 服务 IP 池（显式注入；wbnet 扩展键）。默认 []（空 = /conf
     * 三级来源自治拉池）。设置后不发 /conf——云控直管服务 IP 场景。
     */
    'httpdns_service_ips': readonly string[];
    /**
     * HttpDNS token（wbnet 扩展键）。默认 ''（空 = 内置缺省 token，
     * 与 product httpdns-provider 同源）。
     */
    'httpdns_token': string;
    /**
     * 灾备服务器 IP 列表（对齐元宝同名云控键 infra.network.failover_request_address_list）。
     * 非空覆盖硬编码默认表并启动灾备轮询（fail_over 三表经服务器响应下发）；
     * 空 = fail_over 体系整体不启用。默认 []。
     */
    'failover_request_address_list': readonly string[];
}
/** 默认值。 */
export declare const DEFAULT_INFRA_NETWORK_PARAMS: Readonly<InfraNetworkParams>;
/** 单键元数据：类型 / 默认值 / 特殊说明。供 config.ts 值转换与评审核对。 */
export interface InfraNetworkParamMeta {
    readonly key: InfraNetworkParamKey;
    readonly type: 'boolean' | 'number' | 'string' | 'string[]';
    readonly wbnetDefault: unknown;
    /** 个别键的特殊说明（含 wbnet 与源实现的修正点及理由）。 */
    readonly note?: string;
}
export declare const INFRA_NETWORK_PARAM_META: readonly InfraNetworkParamMeta[];
