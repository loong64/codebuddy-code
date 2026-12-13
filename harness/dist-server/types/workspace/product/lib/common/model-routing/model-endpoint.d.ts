export type Endpoint = {
    readonly kind: 'direct';
    readonly host: string | undefined;
} | {
    readonly kind: 'product-gateway';
    readonly host: string;
};
/**
 * Classify the host of `url` against the product gateway domains
 * ({@link collectProductGatewayDomains}). A missing or malformed url is direct.
 */
export declare function classifyEndpoint(url: string | undefined, gatewayDomains: readonly string[]): Endpoint;
