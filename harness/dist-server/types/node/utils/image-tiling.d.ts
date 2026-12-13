/**
 * Long-image tiling geometry.
 *
 * An image is tiled only when compressing it into a single image would shrink it
 * by more than half: after the short edge is scaled down to the tile size, a long
 * edge above twice that size. Tiles keep the scaled short edge and overlap their
 * neighbours, so text cut by a seam still appears whole in one of them.
 */
/** Pixels shared by two neighbouring tiles along the long edge. */
export declare const TILE_OVERLAP_PX = 60;
/** Upper bound on tiles per image; longer images are scaled down first. */
export declare const MAX_TILES = 6;
export interface TileRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface TilePlan {
    /** Scale applied before cropping; 1 when the short edge already fits. */
    scale: number;
    axis: 'vertical' | 'horizontal';
    /** Crop boxes in the scaled image, in reading order. */
    rects: TileRect[];
    /** Set when the image had to be scaled down to fit MAX_TILES. */
    overview: boolean;
}
/**
 * Plans the tiles for one image.
 *
 * @returns undefined when the image is not long enough to tile, or when the
 * geometry cannot be cut (tile not larger than the overlap, degenerate size).
 */
export declare function planImageTiles(width: number, height: number, maxDimension: number, maxTiles?: number): TilePlan | undefined;
