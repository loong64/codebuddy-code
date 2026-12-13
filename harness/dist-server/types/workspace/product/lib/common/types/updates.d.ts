export interface UpdatesConfiguration {
    disabled?: boolean;
    apiVersion?: UpdateApiVersion;
    /**
     * Startup force auto-update (Issue #99875).
     *
     * When true, on app startup the client immediately calls the update feed
     * (`/v2/update`). If `feed.version` is strictly newer than the running
     * `app.getVersion()`:
     *   - Already-downloaded case: show a blocking modal with a 5s countdown
     *     and then `quitAndInstall()` automatically.
     *   - Not-downloaded case: kick off download, keep a blocking modal with
     *     progress visible for the whole duration, then `quitAndInstall()`
     *     as soon as the download finishes.
     *
     * Runs in parallel with the existing server-driven `forceUpdate` link
     * (`AbstractUpdateService.checkForceUpgrade`). Custom builds may set this
     * to `false` via `apply-brand-patch.js` to keep the legacy prompt flow.
     */
    startupForceAutoUpdate?: boolean;
    checkVersion: {
        url?: string;
        scene?: 'enterprise';
        intervalMillionSeconds?: number;
    };
    download: {
        url: string;
        scene?: 'enterprise';
    };
}
export declare enum UpdateApiVersion {
    V2 = "v2"
}
