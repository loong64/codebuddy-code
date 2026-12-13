/**
 * Product knowledge about where a model request goes: which hosts are product
 * gateways and which models are custom. Pure module (no celljs), safe to deep
 * import as `@genie/product/lib/common/model-routing`.
 */
export * from './custom-model.js';
export * from './gateway-host.js';
export * from './model-endpoint.js';
