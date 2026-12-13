export interface PluginStatusTelemetry {
    status: 'info' | 'warn' | 'error' | 'disable';
    text?: string;
    tooltip?: string;
    isInterval: boolean;
}
