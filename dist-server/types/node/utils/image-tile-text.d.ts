import { type TilePlan } from './image-tiling';
/** One message part for the model: a text label or an encoded image. */
export type TiledImagePart = {
    type: 'text';
    text: string;
} | {
    type: 'image';
    dataUrl: string;
};
export interface TiledImage {
    /** Source size, quoted in the note so the model can relate the tiles to the whole. */
    width: number;
    height: number;
    axis: TilePlan['axis'];
    /** Tile data URLs in reading order. */
    tiles: string[];
    /** Whole-image overview; only present when the image was scaled down to fit the tile cap. */
    overview?: string;
}
/**
 * Builds the note and the per-tile labels sent with a tiled image.
 *
 * The text enters the model context, so it is English: agent-cli is shared with
 * the English product and its tool layer has no i18n.
 */
export declare function tiledImageParts(image: TiledImage): TiledImagePart[];
