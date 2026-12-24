import type { CompressedImageResult, ImageCompressionProfile, ImageCompressionWarningLogger, ResizedImageResult } from './image-process-core';
import type { ImageProcessWorkerRequest, ImageProcessWorkerResponse } from './image-process-worker';
import type { TiledImage } from './image-tile-text';
export declare const IMAGE_PROCESS_WORKER_FILE = "image-process-worker.cjs";
/** Keep at most one warm worker alive across consecutive ViewImage calls; unref() so shutdown never blocks. */
export declare const WARM_IMAGE_WORKER_IDLE_MS = 30000;
/** Bound per-image worker execution so a pathological image cannot hang the queue indefinitely. */
export declare const IMAGE_WORKER_TIMEOUT_MS = 30000;
/** Cap concurrent image worker threads so parallel tasks cannot spike RSS via multiple simultaneous Jimp heaps. */
export declare const MAX_CONCURRENT_IMAGE_WORKERS = 3;
export interface ImageWorkerLike {
    postMessage(message: ImageProcessWorkerRequest): void;
    once(event: 'message', listener: (message: ImageProcessWorkerResponse) => void): unknown;
    once(event: 'error', listener: (error: Error) => void): unknown;
    once(event: 'exit', listener: (code: number) => void): unknown;
    off(event: 'message', listener: (message: ImageProcessWorkerResponse) => void): unknown;
    off(event: 'error', listener: (error: Error) => void): unknown;
    off(event: 'exit', listener: (code: number) => void): unknown;
    terminate(): Promise<number>;
    ref?(): void;
    unref?(): void;
}
export type CreateImageWorker = () => ImageWorkerLike;
export interface ImageWorkerSource {
    acquire(): ImageWorkerLike;
    release(worker: ImageWorkerLike): void;
    dispose(): void;
}
export type ImageWorkerRunFailure = 'worker_unavailable' | 'codec_error' | 'timeout' | 'worker_error' | 'worker_exit';
export type ImageWorkerOutcome<T> = {
    handled: true;
    value: T;
    threadId?: number;
} | {
    handled: false;
    reason: ImageWorkerRunFailure;
    detail?: string;
};
export declare function createWarmImageWorkerSource(create: CreateImageWorker, idleMs?: number): ImageWorkerSource;
export declare function resolveDefaultImageWorkerPath(): string | undefined;
export declare function createDefaultImageWorker(workerPath: string): CreateImageWorker;
interface RunnerConfig {
    source: ImageWorkerSource;
    timeoutMs: number;
    maxConcurrent: number;
}
/** Test hook: inject a custom worker source (or `null` to force in-thread fallback); pass `undefined` to restore default. */
export declare function setImageWorkerRunnerForTest(override: Partial<RunnerConfig> & {
    source: ImageWorkerSource;
} | null | undefined): void;
export declare function disposeImageWorkerPool(): void;
export declare function runCompressInImageWorker(buffer: Buffer, profile: ImageCompressionProfile | undefined, fallbackMime: string, edge: 'long' | 'short', logWarning?: ImageCompressionWarningLogger): Promise<ImageWorkerOutcome<CompressedImageResult | undefined>>;
export declare function runTileInImageWorker(buffer: Buffer, mimeType: string, profile: ImageCompressionProfile, logWarning?: ImageCompressionWarningLogger): Promise<ImageWorkerOutcome<TiledImage | undefined>>;
export declare function runResizeInImageWorker(buffer: Buffer, maxLength: number, edge: 'long' | 'short', logWarning?: ImageCompressionWarningLogger): Promise<ImageWorkerOutcome<ResizedImageResult>>;
export {};
