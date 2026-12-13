import { DateRange } from './logger-protocol.js';
/**
 * 日期范围工具函数
 */
export declare abstract class DateRangeUtils {
    /**
     * 创建最近 N 天的日期范围
     * @param days 天数
     */
    static last(days: number): DateRange;
    /**
     * 创建今天的日期范围
     */
    static today(): DateRange;
    /**
     * 创建昨天的日期范围
     */
    static yesterday(): DateRange;
    /**
     * 格式化为文件名片段
     */
    static toFilename(range: DateRange): string;
    /**
     * 格式化为可读字符串
     */
    static toString(range: DateRange): string;
    /**
     * 验证日期范围
     */
    static validate(range: DateRange): boolean;
}
