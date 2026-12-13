/**
 * Product gateway hosts accept canonical request fields and perform
 * provider-specific translation server-side (the same backend serves every
 * region). Requests to these hosts skip agent-cli compatibility rewriting
 * entirely; the catalog layer is only for direct upstream / third-party
 * endpoints reached through custom model URLs.
 *
 * Patterns are exact hostnames, `*.suffix` wildcards, or bare domains that also
 * match their sub-domains. They come from the product configuration
 * ({@link collectProductGatewayDomains}); nothing is guessed when the config
 * is absent.
 */
export declare function isProductGatewayHost(host: string | undefined, gatewayPatterns?: string | string[]): boolean;
export interface ProductGatewayConfiguration {
    authentication?: {
        attributes?: Record<string, unknown>;
    };
    endpoint?: string;
    stagingEndpoint?: string;
    officialEndpoints?: readonly string[];
}
/**
 * Every host the product configuration names as a gateway: the four login
 * domain groups (`internalDomain` / `externalDomain` / `cloudHostedDomain` /
 * `iOADomain`), the configured endpoints (`endpoint`, `stagingEndpoint`,
 * `officialEndpoints`) and any `extraUrls` the caller resolved at runtime
 * (the endpoint actually in use, a `CODEBUDDY_BASE_URL` override).
 */
export declare function collectProductGatewayDomains(product: ProductGatewayConfiguration | undefined, extraUrls?: ReadonlyArray<string | undefined>): string[];
