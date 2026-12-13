import { FileNameService } from './file-name-service-protocol.js';
interface FormattedDatetime {
    year: string;
    month: string;
    day: string;
    hour: string;
    minute: string;
    second: string;
}
export declare class FileNameServiceImpl implements FileNameService {
    mermaid(suffix: string): string;
    history(isoString: string): string;
    /**
     * 格式化日期时间
     * @param isoString ISO 时间字符串，格式如 2024-01-01T12:00:00.000Z
     * @returns 格式化后的日期时间对象
     */
    protected formattedDatetime(isoString?: string): FormattedDatetime;
}
export {};
