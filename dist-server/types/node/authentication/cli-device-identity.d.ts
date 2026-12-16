/**
 * Agent CLI 持久化设备身份与客户端标识纯工具。
 *
 * 与 WorkBuddy `stable-device-info` 同口径，但使用 CLI 传入的 `configDir`
 * （来自 `FilePathService.sharedDataPath`，默认 `~/.codebuddy` 或定制版目录），
 * 绝不写入 `~/.workbuddy`。
 */
export declare const HEADER_DEVICE_ID = "X-Device-Id";
export declare const HEADER_CHANNEL_DEVICE_ID = "X-Channel-Device-Id";
export declare const HEADER_DEVICE_NAME = "X-Device-Name";
export declare const HEADER_CLIENT_VERSION = "X-Client-Version";
export declare const HEADER_CLIENT_PLATFORM = "X-Client-Platform";
export declare const HEADER_CLIENT_PRODUCT = "X-Client-Product";
export type CliClientOsPlatform = 'windows' | 'macos' | 'linux';
export interface StableCliDeviceIdOptions {
    /** 设备标识持久化目录（通常为 FilePathService.sharedDataPath）。 */
    configDir: string;
    onReset?: (previousId: string, nextId: string) => void;
    /** 单测注入硬件 UUID 探针；省略时走平台原生探针。 */
    readHardwareMachineId?: () => string | undefined;
}
/** 同步读取本机硬件 UUID；失败返回 undefined（绝不抛错）。 */
export declare function readHardwareMachineIdSync(): string | undefined;
/**
 * 读取或生成当前 CLI 安装实例的稳定设备 ID（持久化在 `<configDir>/device-id`）。
 * 拷贝配置目录到另一台机器时会按 `device-id.machine` 识别变化并重新生成。
 */
export declare function getStableCliDeviceId(options: StableCliDeviceIdOptions): string;
/** 获取面向用户展示的设备名（macOS 优先 scutil ComputerName，否则 os.hostname）。 */
export declare function getFriendlyCliDeviceName(): string;
/** 截断原始展示名至 64 个 Unicode 码点，剔除孤立代理码元并做单次 UTF-8 百分号编码（空格为 %20）。 */
export declare function encodeDeviceNameHeader(raw: string | undefined): string | undefined;
/** 将 OS 平台名归一为服务端约定的 `macos` / `windows` / `linux`。 */
export declare function toCliClientOsPlatform(osName?: string | undefined): CliClientOsPlatform | undefined;
/** 校验 HTTP Header 值仅含安全可见 ASCII 字符，防止非 ASCII（如中文产品名）引发 ERR_INVALID_CHAR。 */
export declare function toSafeAsciiHeaderValue(value: string | undefined): string | undefined;
/** 仅供单元测试清空进程内缓存。 */
export declare function resetCliDeviceIdentityCacheForTests(): void;
