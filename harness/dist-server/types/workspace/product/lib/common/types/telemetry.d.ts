export interface TelemetryConfiguration {
    report?: {
        standard?: StandardEventConfiguration;
        model?: TelemetryEndpoint;
    };
    tracing?: TracingTelemetryEndpoint;
}
export interface TracingTelemetryEndpoint extends TelemetryEndpoint {
    /** primary OTLP 通道 BatchSpanProcessor 攒批周期（ms），缺省由客户端决定 */
    scheduledDelayMillis?: number;
}
export interface TelemetryEndpoint {
    /** 上报地址 */
    url: string;
    /** 携带的请求头 */
    headers?: Record<string, string>;
    /** 是否启用 */
    enabled: boolean;
    /** 上报路由 */
    path?: string;
}
export interface StandardEventConfiguration extends TelemetryEndpoint {
    /** 是否上报代码片段 */
    reportCodeSnippet?: boolean;
}
