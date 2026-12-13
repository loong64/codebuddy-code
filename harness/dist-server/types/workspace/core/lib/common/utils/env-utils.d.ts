export declare namespace EnvUtils {
    /**
     * Session-id placeholders, resolved where the session is known (skills and commands: the
     * current session; model credentials: the task's root session), never at load time: an
     * inherited env value (e.g. a CLI started from another session's shell) must not bake in.
     * Pass as `reserved` to {@link resolveEnvVariables}.
     */
    const SESSION_ID_PLACEHOLDERS: readonly ['CODEBUDDY_SESSION_ID', 'CLAUDE_SESSION_ID'];
    /** Replaces every {@link SESSION_ID_PLACEHOLDERS} occurrence with `sessionId`. */
    function resolveSessionIdPlaceholders(value: string, sessionId: string): string;
    function isNodeRuntime(): boolean;
    /**
     * 解析字符串中的环境变量引用。
     * 支持 ${VAR_NAME} 语法，将其替换为对应的环境变量值。
     * 如果环境变量不存在，保留原始占位符。
     *
     * @example
     * // 假设 process.env.MY_API_KEY = "sk-secret"
     * resolveEnvVariables("${MY_API_KEY}") // 返回 "sk-secret"
     * resolveEnvVariables("prefix_${MY_API_KEY}_suffix") // 返回 "prefix_sk-secret_suffix"
     * resolveEnvVariables("${UNDEFINED_VAR}") // 返回 "${UNDEFINED_VAR}"
     * resolveEnvVariables("no-variables") // 返回 "no-variables"
     *
     * @param reserved names kept literal even when set; the caller resolves them later (e.g. per session).
     */
    function resolveEnvVariables(value: string | undefined, reserved?: readonly string[]): string | undefined;
    /**
     * 检查字符串是否包含环境变量引用。
     *
     * @example
     * hasEnvVariables("${MY_VAR}") // 返回 true
     * hasEnvVariables("no-variables") // 返回 false
     */
    function hasEnvVariables(value: string | undefined): boolean;
    function isWindows(): boolean;
    function isMacOS(): boolean;
}
