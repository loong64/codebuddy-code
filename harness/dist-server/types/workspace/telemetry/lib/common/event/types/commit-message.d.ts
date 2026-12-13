export interface CommitGenerateTelemetry {
    /**
     * 请求模型ID
     */
    requestModelId: string;
    /**
     * 请求模型名称
     */
    requestModelName: string;
    /**
     * 响应模型ID
     */
    responseModelId: string;
    /**
     * 请求 id
     */
    requestId: string;
}
export interface CommitGenerateCancelTelemetry {
    /**
     * 请求模型ID
     */
    requestModelId: string;
    /**
     * 请求模型名称
     */
    requestModelName: string;
    /**
     * 请求 id
     * */
    requestId: string;
    /**
     * 取消原因
     */
    reason: 'abort' | 'timeout';
}
