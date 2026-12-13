import { MODEL_OVERLAYS, type ProviderOverlay } from '../../../../ai/lib/model-catalog/index.js';
export { MODEL_OVERLAYS };
export { findModelOverlay } from '../../../../ai/lib/model-catalog/index.js';
export type { ModelOverlay, ProviderOverlay } from '../../../../ai/lib/model-catalog/index.js';
export declare const PROVIDER_OVERLAYS: Readonly<Record<string, ProviderOverlay>>;
export declare function findProviderOverlayForHost(host: string | undefined): string | undefined;
