export interface KnowledgeBaseConfiguration {
    /**
     * 知识库服务提供商
     */
    provider?: string;
    /**
     * 自定义服务地址
     */
    url?: string;
    attributes?: {
        enterprisePath?: string;
        listPath?: string;
        queryPath?: string;
    };
}
