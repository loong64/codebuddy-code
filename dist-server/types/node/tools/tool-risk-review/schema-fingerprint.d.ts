/**
 * 克隆、递归冻结 JSON Schema 并预计算 SHA-256 指纹登记到不可变指纹表。
 * 返回冻结副本及其指纹；无法克隆或非对象 schema 时原样返回并不入缓存。
 */
export declare function freezeSchemaForFingerprint<T>(schema: T): {
    schema: T;
    fingerprint: string | undefined;
};
/** zod schema 需调用方先 `await preloadZodToJsonSchema()`，否则按无法计算返回 `undefined`。 */
export declare function fingerprintToolInputSchema(schema: unknown): string | undefined;
