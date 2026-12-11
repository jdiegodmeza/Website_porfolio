import type { ImageMetadata } from 'astro';

/**
 * GALLERY PHOTOS
 * To add a photo:
 *   1. Drop the file into src/assets/photos/ (JPG, PNG, WebP or AVIF; export at ~2400px on the long side).
 *   2. Add one line below. Order here = order on the page.
 *
 * layout: "wide" = 16:9, spans two columns on desktop / full width on mobile.
 *         "tall" = 4:5, one column.
 * featured: true shows the photo in Selected Work; false keeps it in the file but off the page.
 *
 * Layout tip (desktop, 3 columns): each "wide" photo shares a row with one "tall" photo, and the
 * remaining talls sit three to a row. The grid ends flush when (talls - wides) is 0, 3, 6...
 * e.g. 4 wide + 7 tall. On mobile any leftover tall photo is shown full width automatically.
 *
 * alt: describe what's in the photo for people using screen readers (required, the build fails without it).
 */
export type Category = 'live' | 'crowd' | 'backstage' | 'portraits';

export interface PhotoEntry {
  file: string;
  alt: string;
  category: Category;
  featured: boolean;
  layout: 'wide' | 'tall';
  event: string;
  date: string; // YYYY-MM-DD
}

export const photos: PhotoEntry[] = [
  { file: 'placeholder-01.jpg', alt: '[ALT] Singer at the front of the stage under amber light', category: 'live', featured: true, layout: 'wide', event: '[EVENT]', date: '2026-11-15' },
  { file: 'placeholder-02.jpg', alt: '[ALT] Guitarist mid-solo, backlit', category: 'live', featured: true, layout: 'tall', event: '[EVENT]', date: '2026-11-15' },
  { file: 'placeholder-03.jpg', alt: '[ALT] Front rows singing along with hands raised', category: 'crowd', featured: true, layout: 'tall', event: '[EVENT]', date: '2026-10-30' },
  { file: 'placeholder-04.jpg', alt: '[ALT] Band huddled backstage before walking on', category: 'backstage', featured: true, layout: 'tall', event: '[EVENT]', date: '2026-10-30' },
  { file: 'placeholder-05.jpg', alt: '[ALT] Wide view of the stage and a packed room', category: 'crowd', featured: true, layout: 'wide', event: '[EVENT]', date: '2026-10-12' },
  { file: 'placeholder-06.jpg', alt: '[ALT] Portrait of the drummer against a dark wall', category: 'portraits', featured: true, layout: 'tall', event: '[EVENT]', date: '2026-10-12' },
  { file: 'placeholder-07.jpg', alt: '[ALT] Bassist jumping off the drum riser', category: 'live', featured: true, layout: 'tall', event: '[EVENT]', date: '2026-09-21' },
  { file: 'placeholder-08.jpg', alt: '[ALT] Full band on stage during the final song', category: 'live', featured: true, layout: 'wide', event: '[EVENT]', date: '2026-09-21' },
  { file: 'placeholder-09.jpg', alt: '[ALT] Setlist taped to the stage floor', category: 'backstage', featured: true, layout: 'tall', event: '[EVENT]', date: '2026-09-05' },
  { file: 'placeholder-10.jpg', alt: '[ALT] Singer portrait in the green room', category: 'portraits', featured: true, layout: 'tall', event: '[EVENT]', date: '2026-09-05' },
  { file: 'placeholder-11.jpg', alt: '[ALT] Crowd surfer carried over the barrier', category: 'crowd', featured: true, layout: 'wide', event: '[EVENT]', date: '2026-08-17' },
  { file: 'placeholder-12.jpg', alt: '[ALT] Keyboard player lit by a single spotlight', category: 'live', featured: false, layout: 'tall', event: '[EVENT]', date: '2026-08-17' },
];

export const categories: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live' },
  { id: 'crowd', label: 'Crowd' },
  { id: 'backstage', label: 'Backstage' },
  { id: 'portraits', label: 'Portraits' },
];

// ---------------------------------------------------------------------------
// Below: resolves file names to optimized images. You shouldn't need to edit it.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true },
);

export function photo(file: string): ImageMetadata {
  const mod = files[`../assets/photos/${file}`];
  if (!mod) throw new Error(`Photo "${file}" not found in src/assets/photos/. Check the file name in src/data/photos.ts.`);
  return mod.default;
}

export const gallery = photos
  .filter((p) => p.featured)
  .map((p) => {
    if (!p.alt?.trim()) throw new Error(`Photo "${p.file}" is missing alt text in src/data/photos.ts.`);
    return { ...p, image: photo(p.file) };
  });

/** Hero, about and social images. Swap the file names to use different photos. */
export const pagePhotos = {
  heroDesktop: photo('hero-desktop.jpg'),
  heroMobile: photo('hero-mobile.jpg'),
  heroAlt: '[ALT] Singer reaching toward the crowd under amber stage light',
  about: photo('about-pit.jpg'),
  aboutAlt: 'Juan Diego Diaz photographing a concert from the photo pit',
};
