export interface ActivityNotifyTelemetry {
    activityId: string;
    processType: 'click' | 'close' | 'show';
    content?: string;
}
