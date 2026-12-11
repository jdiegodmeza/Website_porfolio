import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/** Keep only widths the source can actually provide (never upscale). */
export const fit = (img: ImageMetadata, widths: number[]) => {
  const ok = widths.filter((w) => w <= img.width);
  return ok.length ? ok : [img.width];
};

/** AVIF + WebP srcsets for one image. Results are cached by Astro, so calling twice is free. */
export async function responsive(img: ImageMetadata, widths: number[]) {
  const w = fit(img, widths);
  const [avif, webp] = await Promise.all([
    getImage({ src: img, widths: w, format: 'avif', quality: 60 }),
    getImage({ src: img, widths: w, format: 'webp', quality: 75 }),
  ]);
  return { avif: avif.srcSet.attribute, webp: webp.srcSet.attribute, fallback: webp.src, width: img.width, height: img.height };
}

/** Art-directed hero: separate desktop and mobile crops. Shared by <Hero> and the <head> preload. */
export const HERO_BREAKPOINT = '(max-width: 767px)';
export const HERO_SIZES = '100vw';
export async function heroImages(desktop: ImageMetadata, mobile: ImageMetadata) {
  const [d, m] = await Promise.all([
    responsive(desktop, [960, 1280, 1600, 1920, 2400]),
    responsive(mobile, [480, 640, 828, 1080, 1290]),
  ]);
  return { desktop: d, mobile: m };
}
