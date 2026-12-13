/**
 * 本地自动化运行失败明细事件。
 * daemon 通过 monitor bridge 发给 Desktop main，最终写入 Galileo OTel `/v1/logs`；
 * 路由命中后不得再进入默认 Aegis custom event 通道。
 */
export declare const AUTOMATION_FAILURE_GALILEO_EVENT = "automation.run.failure_detail";
