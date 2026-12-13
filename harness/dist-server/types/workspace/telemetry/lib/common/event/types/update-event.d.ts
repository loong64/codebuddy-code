/**
 * App Update telemetry types.
 *
 * Reports key milestones of the desktop auto-updater so that the bundle id
 * migration funnel can be observed end-to-end:
 *
 *   feed_marked       -> server returned a migration-marked feed
 *   verify_failed     -> download/verify pipeline rejected the package
 *   helper_spawned    -> custom installer helper has been spawned
 *   install_consumed  -> last-install-result.json consumed after restart
 *   fallback_squirrel -> a non-migration feed handed back to Squirrel.Mac
 *
 * Common fields (appVersion / platform / arch / userId / tenantId / ...) are
 * automatically injected by the EventService processor chain.
 */
export declare enum AppUpdateActionType {
    FeedMarked = "feed_marked",
    VerifyFailed = "verify_failed",
    HelperSpawned = "helper_spawned",
    InstallConsumed = "install_consumed",
    FallbackSquirrel = "fallback_squirrel"
}
export interface AppUpdateTelemetry {
    action: AppUpdateActionType;
    /**
     * JSON-stringified detail payload. Kept as a free-form string (mirroring
     * IdeLifecycleTelemetry.text) so that adding new fields does not require
     * cross-package telemetry type changes.
     */
    text?: string;
}
