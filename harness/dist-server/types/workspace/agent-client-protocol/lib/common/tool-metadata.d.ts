type Metadata = Record<string, unknown>;
/** Merge ACP tool patches, retaining omitted fields and honoring explicit null/false clears. */
export declare function mergeAcpToolMetadata(previous: unknown, incoming: unknown): Metadata | undefined;
/** The argument is an ACP _meta object, rather than the tool update envelope. */
export declare function readAcpToolMetadata(meta: unknown): Metadata | undefined;
export {};
