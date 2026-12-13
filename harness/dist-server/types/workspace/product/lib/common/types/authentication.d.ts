export declare enum AuthenticationType {
    /**
     * 自定义 token 登录
     */
    CUSTOM_TOKEN = "custom-token",
    /**
     * 微信登录
     */
    WECHAT = "wechat",
    /**
     * 通过外部链接登录
     */
    EXTERNAL_LINK = "external-link",
    EXTERNAL_LINK_V2 = "external-link-v2",
    /**
     * 通过 IDE 宿主提供
     */
    IDE_HOST = "ide-host",
    /**
     * 支持自定义域名登录
     */
    CUSTOM_HOSTNAME = "custom-hostname",
    CLI_EXTERNAL_LINK = "cli-external-link",
    ACCOUNT_SCOPED_EXTERNAL_LINK = "account-scoped-external-link"
}
export interface AuthenticationConfiguration<T extends object = object> {
    id: string;
    type: AuthenticationType;
    label: string;
    endpoint?: string;
    attributes: T & {
        /**
         * @default X-Username
         */
        usernameHeader?: string;
        usernameEncode?: string;
        /**
         * @default Authentication
         */
        tokenHeader?: string;
        /**
         * token 类型，当前支持 'oauthAccessToken' | 'bearerToken'
         */
        tokenType: 'oauthAccessToken' | 'bearerToken';
        /**
         * token 透传
         */
        token?: string;
        /**
         * 企业 ID（专享版/自定义 token 场景显式提供）。
         * 当 JWT iss 不含 sso- 前缀（如 Keycloak realm 形式）无法解析出 enterpriseId 时，
         * 用此字段直接指定，供 ModelsProductProvider 拉取企业模型列表。
         */
        enterpriseId?: string;
        /**
         * 是否在登录成功后自动打开侧边栏对话
         */
        startChatAfterCompleted?: boolean;
        /**
         * 当 type 为 {@link AuthenticationType.CustomHostname}
         * 可以设置 hostname 后缀 {@example .copilot.tencent.com}
         */
        postfixForHostname?: string;
        subtypes?: AuthenticationType[];
        /**
         * 当 type 为 {@link AuthenticationType.CustomHostname}
         * 可以设置登录页面 title {@example 企业域名登录 / SSO 登录}
         */
        titleForHostname?: string;
        /**
         * 目前默认使用的 id + type 组合得到，为了兼容之前的登录方式，这里允许自定义。
         */
        secretKey?: string;
        /**
         * 不同类型的登录方式，可以设置不同的前缀路径
         * 当 type 为 {@link AuthenticationType.EXTERNAL_LINK_V2} 时，需要设置 prefixPath 为 /plugin
         */
        prefixPath?: string;
        /**
         * 国内后端域名
         */
        internalDomain?: string | string[];
        /**
         * 国内后端域名
         */
        externalDomain?: string | string[];
        /**
         * 国内 iOA 环境后端域名
         */
        iOADomain?: string | string[];
        /** CloudHosted 环境后端域名 */
        cloudHostedDomain?: string | string[];
        /** 运行平台，如果不设置则取外层配置中的 platform */
        platform?: string;
        storageKey?: string;
        /** 允许注入和传递给 web 调起的 launch schema 白名单、没有认为不限制 */
        launchSchemaWhitelist?: string[];
    };
}
/**
 * 产品环境服务 DI Symbol。原定义于 @genie/authentication，为破除
 * authentication↔telemetry 循环依赖下移至此；authentication 保留 re-export 兼容。
 */
export declare const ProductEnvService: unique symbol;
