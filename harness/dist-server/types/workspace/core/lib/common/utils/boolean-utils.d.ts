/**
 * Boolean 工具类
 * 提供布尔值判断和转换的工具方法
 */
export declare abstract class BooleanUtils {
    /**
     * 检查字符串是否表示 "true"
     * 支持多种表示 true 的值: "1", "true", "yes", "on"
     *
     * @param value 要检查的值
     * @returns 是否为 truthy 值
     *
     * @example
     * ```typescript
     * BooleanUtils.isTruthy('1')      // true
     * BooleanUtils.isTruthy('true')   // true
     * BooleanUtils.isTruthy('yes')    // true
     * BooleanUtils.isTruthy('on')     // true
     * BooleanUtils.isTruthy('false')  // false
     * BooleanUtils.isTruthy(undefined) // false
     * ```
     */
    static isTruthy(value: string | boolean | undefined): boolean;
    /**
     * 检查字符串是否表示 "false"
     * 支持多种表示 false 的值: "0", "false", "no", "off"
     *
     * @param value 要检查的值
     * @returns 是否为 falsy 值
     *
     * @example
     * ```typescript
     * BooleanUtils.isFalsy('0')       // true
     * BooleanUtils.isFalsy('false')   // true
     * BooleanUtils.isFalsy('no')      // true
     * BooleanUtils.isFalsy('off')     // true
     * BooleanUtils.isFalsy('true')    // false
     * BooleanUtils.isFalsy(undefined) // false
     * ```
     */
    static isFalsy(value: string | boolean | undefined): boolean;
    /**
     * 将字符串转换为布尔值
     *
     * @param value 要转换的值
     * @param defaultValue 默认值（当无法确定时返回）
     * @returns 转换后的布尔值
     *
     * @example
     * ```typescript
     * BooleanUtils.toBoolean('true')           // true
     * BooleanUtils.toBoolean('false')          // false
     * BooleanUtils.toBoolean('invalid', true)  // true (使用默认值)
     * BooleanUtils.toBoolean(undefined, false) // false (使用默认值)
     * ```
     */
    static toBoolean(value: string | boolean | undefined, defaultValue?: boolean): boolean;
}
