import { Logger } from '@celljs/core';
import { ProductConfiguration, ProductProvider, ProductProviderContext } from '../../workspace/product/lib/common/index.js';
import { FileSystem } from '../../workspace/runtime/lib/common/index.js';
import { SettingsManager } from '../settings';
/**
 * 插件客户端产品提供者。根据不同网络环境加载额外配置。
 */
export declare class ClientInternetEnviromentProductProvider implements ProductProvider {
    priority: number;
    protected readonly fs?: FileSystem;
    protected readonly logger: Logger;
    protected readonly settingsManager: SettingsManager;
    private cachedProductConfigurations;
    protected init(): void;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
    /**
     * 按网络环境 / endpoint 域名推导 deployment type，仅在宿主未注入 deploymentType（CLI 独立运行）
     * 时作为兜底使用——`cli-saas` 是一份产物同时服务 SaaS / 专享版 / 私有化，没有可区分的打包值，
     * 只能运行时推（见 #34747：专享版/企业版 X-Product 错误）。挂在宿主下时该结果会被
     * `withHostDeploymentType` 覆盖，以宿主打包值为准。
     */
    private resolveDeploymentType;
    private extractDomain;
    /**
     * 把 `cloudHostedDomain` 通配符模板（如 `*.sso.copilot.tencent.com`）编译成锚定正则。
     * captureWildcard=true 时 `*` 作为捕获组，用于提取前缀；否则仅做匹配。
     */
    private compileWildcardPattern;
    private isDomain;
    /**
     * 从企业 endpoint 域名前缀解析 enterpriseId：`<enterpriseId>.sso.copilot.tencent.com`
     * 命中 `cloudHostedDomain` 通配模板时，`*` 捕获到的前缀段即 enterpriseId。
     * 无 endpoint / 无模板 / 不匹配 / 前缀为空时返回 undefined。
     */
    private resolveEnterpriseIdFromEndpoint;
    /**
     * 读取宿主注入的产品配置中显式声明的权威字段：
     * - `endpoint`——该 session 的权威后端网关地址；
     * - `deploymentType`——宿主打包产物声明的部署形态，决定 X-Product header。
     * 无注入或字段缺失时返回 undefined（此时由 product.<env>.json / 上游 provider 决定，
     * 即 CLI 独立运行时回落到自身打包值）。
     *
     * 读取顺序与 env-product-provider.ts 对齐，覆盖宿主两种下发形态：
     * 1. 内联 env（ACC_PRODUCT_CONFIG_V3/V2）——常规形态；
     * 2. 落盘文件（ACC_PRODUCT_CONFIG_PATH）——Linux 上整份配置超阈值时，宿主会删除内联
     *    env、只留文件路径以规避 execve E2BIG（阈值判定的是整份 JSON 体积，多agent /
     *    大模型清单场景很容易触发，与 endpoint 字段本身大小无关）。缺了这条回退，spill
     *    场景会读不到权威 endpoint，导致修复在真实大配置路径下失效。
     *
     * 内联优先、文件兜底：内联存在即代表宿主本轮下发的权威值，无需再读盘。两个字段来自同一份
     * 快照，因此以「第一个存在的快照」整体为准，不逐字段跨快照拼接——否则 endpoint 与
     * deploymentType 可能来自不同轮次的下发而互相矛盾。
     */
    private resolveAuthoritativeFieldsFromEnv;
    /**
     * 从ACC_PRODUCT_CONFIG_PATH 落盘文件解析权威字段。fs 为 @Optional 注入，
     * headless / 无文件系统能力时缺省，此时安全返回空结果。
     */
    private resolveAuthoritativeFieldsFromConfigFile;
    private getNetworkEnviromentFromConfigEnv;
}
