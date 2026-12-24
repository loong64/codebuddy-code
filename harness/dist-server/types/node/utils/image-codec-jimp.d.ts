import type { ImageCodecImage } from './image-codec-types';
/** Pure-JS Jimp backend: default for local CLI/Desktop and load-failure / BMP fallback on cloud pods. */
export declare function readImageWithJimp(input: Buffer): Promise<ImageCodecImage>;
