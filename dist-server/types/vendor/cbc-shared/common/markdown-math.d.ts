interface MathOptions {
    trimInline?: boolean;
    inlineSingleLine?: boolean;
    inlineNonEmpty?: boolean;
}
export declare function normalizeLatexDelimiters(source: string, options?: MathOptions): string;
/** Preserve display-first search semantics: removing a display range can remove an inline opener. */
export declare function stripLatexMath(source: string): string;
/** The CLI retains its code-span/streaming policy but shares bounded escape and close lookups. */
export declare function createLatexDelimiterIndex(source: string): {
    isEscaped: (index: number) => boolean;
    findClosingDisplay(start: number): number;
};
/** Keep pathological input away from every downstream Markdown/math parser, without dropping its text. */
export declare function needsMarkdownMathFallback(source: string, maxLength?: number): boolean;
export declare function markdownMathFallback(source: string, maxLength?: number): string | undefined;
export {};
//# sourceMappingURL=markdown-math.d.ts.map