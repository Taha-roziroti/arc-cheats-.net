const RASTER_EXT = /\.(png|jpe?g|webp)$/i;

/**
 * Screenshots are served at their native file size only.
 * Downscaled 320–960 variants looked soft when the layout stretched them.
 */
export const CARD_IMAGE_WIDTHS = [] as const;
export const CARD_IMAGE_SIZES = '(min-width: 1024px) 720px, 100vw';
export const HERO_IMAGE_WIDTHS = [] as const;
export const HERO_IMAGE_SIZES = '(min-width: 1024px) 720px, 100vw';
export const THUMB_IMAGE_WIDTHS = [] as const;
export const DEFAULT_IMAGE_WIDTHS = [] as const;

export function stripRasterExt(src: string): string {
  return src.replace(RASTER_EXT, '');
}

/** Always the master asset — never a width-suffixed derivative. */
export function webpSrc(src: string, _width?: number): string {
  return src.replace(/-\d+(?=\.webp$)/i, '');
}

export function responsiveSrcSet(_src: string, _widths: readonly number[] = DEFAULT_IMAGE_WIDTHS): string {
  return '';
}

export function defaultWebpSrc(src: string, _widths?: readonly number[]): string {
  return webpSrc(src);
}
