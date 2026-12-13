/** Validate a single name before using it as a directory or file path component. */
export declare function isSafePathSegment(name: unknown): name is string;
/** Validate one name for use on both POSIX and Windows. */
export declare function isPortablePathSegment(name: unknown): name is string;
