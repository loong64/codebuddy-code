import { Logger } from '@celljs/core';
import type { Session } from '../../../../../vendor/cbc-core/node/index.js';
import { CheckpointService, FileTrackService } from './checkpoint-protocol.js';
export declare const INITIAL_VERSION = 0;
export declare class FileTrackServiceImpl implements FileTrackService {
    protected readonly logger: Logger;
    protected readonly checkpointService: CheckpointService;
    protected init(): void;
    /** 跟踪文件 */
    trackFile(session: Session, filePath: string): Promise<boolean>;
}
