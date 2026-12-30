import { Logger } from '@celljs/core';
import { type ISandboxCLILifecycle } from '../sandbox-cli/sandbox-cli-lifecycle-protocol';
import { SandboxTurnConfig } from '../sandbox-cli/sandbox-turn-config';
import { SandboxCenterIpcClient } from '../sensitive-content/sandbox-center-ipc-client-protocol';
/** 解析媒体产物输出目录：必须落在当前工作区内，防止 output_dir 把产物写到工作区外。 */
export declare function resolveMediaOutputDir(outputDir: string | undefined, defaultDirName: string): Promise<string>;
/**
 * 落盘前再次确认输出目录仍落在工作区内：生成或下载期间目录可能被替换成指向外部的符号链接。
 */
export declare function assertMediaOutputDir(dir: string): Promise<string>;
/** 落盘前在同一把路径锁内复核目录与最终文件路径，拒绝被替换成符号链接的目标。 */
export declare function assertMediaOutputTarget(outputDir: string, filePath: string): Promise<void>;
/** 媒体产物只接文件备份，不参与路径和网络权限裁决。 */
export declare class MediaFileWriter {
    protected readonly turnConfig?: SandboxTurnConfig;
    protected readonly lifecycle?: ISandboxCLILifecycle;
    protected readonly centerClient?: SandboxCenterIpcClient;
    protected readonly logger: Logger;
    writeFile(filePath: string, data: Buffer, beforeWrite?: () => Promise<void>): Promise<void>;
    /** 宿主 POSIX 文件用 O_NOFOLLOW 打开写入，避免最后一段被替换成符号链接；VFS 与 Windows 走原写入通道。 */
    private writePayload;
}
