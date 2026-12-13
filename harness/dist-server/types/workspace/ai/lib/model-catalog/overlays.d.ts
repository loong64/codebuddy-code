import type { ModelCatalogCompat, ThinkingLevelMap } from './types.js';
/**
 * Local corrections layered over the vendored pi catalog.
 *
 * pi keeps the same two-level shape (provider → model). This file carries what
 * the upstream data cannot: provider protocol corrections and
 * request quirks that only exist because genie's request shape
 * differs from pi's (a user-configured or built-in default `temperature`,
 * SDK-shaped reasoning replay).
 *
 * Precedence, lowest to highest: catalog entry → provider overlay → model
 * overlay → the user's own `models.json` (`provider` / `compat` /
 * `thinkingLevelMap`). See docs/tech-design/model-catalog-pi-dev-source.md §5.
 */
export interface ProviderOverlay {
    /**
     * Request hosts that identify this provider when the request URL is known:
     * exact hostnames or `*.suffix` / `*-suffix` wildcards (lower-case).
     */
    hosts?: readonly string[];
    /** Compat applied to every model served by the provider. */
    compat?: ModelCatalogCompat;
    /** Explicit protocol preset: only this provider's catalog entries and model overlays may override these defaults. */
    modelDefaults?: ModelOverlay & {
        reasoning?: boolean;
    };
}
export interface ModelOverlay {
    compat?: ModelCatalogCompat;
    /** Replaces the catalog map wholesale when set. */
    thinkingLevelMap?: ThinkingLevelMap;
}
export declare const PROVIDER_OVERLAYS: Readonly<Record<string, ProviderOverlay>>;
export declare const MODEL_OVERLAYS: Readonly<Record<string, ModelOverlay>>;
export interface ModelFamilyFallback {
    provider: string;
    /** MODEL_OVERLAYS key used when the exact `provider/id` key has no overlay. */
    overlay: string;
}
/** Family rule for a namespace-stripped model id, if any. */
export declare function findModelFamilyFallback(modelId: string): ModelFamilyFallback | undefined;
/** Provider overlay whose `hosts` match the (lower-cased) request host, if any. */
export declare function findProviderOverlayForHost(host: string | undefined, overlays?: Readonly<Record<string, ProviderOverlay>>): string | undefined;
/** First model overlay found for the candidate keys, tried in order. */
export declare function findModelOverlay(candidates: readonly string[]): ModelOverlay | undefined;
