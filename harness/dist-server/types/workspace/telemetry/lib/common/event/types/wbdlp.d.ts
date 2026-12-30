/**
 * 外置制品（pdf-cli / slidep / wbdlp 等）下载与外置 DLP 组件的 Galileo 日志事件。
 *
 * 通过 `DesktopMonitorService.reportOtelLog` 写 Galileo `/v1/logs`；字段只含制品 id、
 * 版本、平台、状态、耗时、文件名，不带路径与错误原文（BL-CLI-11）。
 * 发送端自带同进程去重 + 会话级上限，常规启动（全部 cache-hit）不产生事件。
 */
export declare const DESKTOP_ARTIFACT_DOWNLOAD_EVENT = "desktop.artifact.download";
export declare const DESKTOP_WBDLP_VERIFY_EVENT = "desktop.dlp.wbdlp.verify";
export declare const DESKTOP_WBDLP_READY_EVENT = "desktop.dlp.wbdlp.ready";
export declare const DESKTOP_ARTIFACT_INTEGRITY_EVENT = "desktop.artifact.integrity";
