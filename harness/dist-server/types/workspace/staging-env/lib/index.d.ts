/** 判断主机名是否属于官方测试/预发域名。 */
export declare function isOfficialStagingHost(hostname: string): boolean;
/** 判断 URL/endpoint 是否指向官方测试/预发域名（仅放行无凭据的 https 地址）。 */
export declare function isOfficialStagingEndpoint(endpoint: unknown): boolean;
/**
 * Staging 环境感知 SSOT——仓内各包（agent-ui / ardot-infra …）一律引用本包，
 * 禁止再内联副本（此前 agent-ui 与 ardot-infra 各持一份，注释对齐仍漂移）。
 *
 * 三源按优先级：
 *   1. 部署模板注入 `window.RUN_ENV = 'staging'`
 *   2. Desktop dev 切环境写入 `localStorage.__dev_env_state__`
 *   3. host fallback：helm 漏设 RUN_ENV 时按域名判断
 * （Desktop 不注入 RUN_ENV，必须依赖源 2/3。）
 */
export declare function isStagingEnv(): boolean;
/** Desktop dev 当前所处的非生产环境。prod 与非 Desktop 环境下不产生。 */
export interface DevEnvInfo {
    /** 'staging' | 'staging-intl' | 'custom:<name>' */
    env: string;
    /** 该环境的后端域名，供 UI hover 展示。 */
    endpoint?: string;
    /** 泳道标识，仅自定义环境配了才有。 */
    laneId?: string;
}
/**
 * 读取 Desktop dev 当前环境信息，供侧栏环境徽章展示；prod 返回 undefined（不占位）。
 *
 * laneId 重复校验是纵深防御：localStorage 可被手改，脏值不应渲染。
 */
export declare function getDevEnvInfo(): DevEnvInfo | undefined;
/** Desktop dev 切到 `custom:<name>` 时主进程同步的 endpoint（去尾斜杠）；其他情况返回 undefined。 */
export declare function getCustomDevEnvEndpoint(): string | undefined;
