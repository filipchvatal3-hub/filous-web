import type { ImageMetadata } from 'astro';

// Galerie kategorií — z portfolio_foto/{family,events,other,portraits,travelling,vehicles}/
const galleryImages = import.meta.glob<{ default: ImageMetadata }>(
  '/portfolio_foto/{family,events,other,portraits,travelling,vehicles}/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);

// Hero slideshow — z portfolio_foto/galerie/
const heroImagesGlob = import.meta.glob<{ default: ImageMetadata }>(
  '/portfolio_foto/galerie/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);

// About slideshow — z portfolio_foto/about/
const aboutImagesGlob = import.meta.glob<{ default: ImageMetadata }>(
  '/portfolio_foto/about/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);

/**
 * Přirozené řazení — "family_2" před "family_10".
 */
function naturalSort(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

export function getImagesForCategory(slug: string): ImageMetadata[] {
  return Object.entries(galleryImages)
    .filter(([path]) => path.includes(`/portfolio_foto/${slug}/`))
    .sort(([a], [b]) => naturalSort(a, b))
    .map(([, mod]) => mod.default);
}

export const heroImages: ImageMetadata[] = Object.entries(heroImagesGlob)
  .sort(([a], [b]) => naturalSort(a, b))
  .map(([, mod]) => mod.default);

export const aboutImages: ImageMetadata[] = Object.entries(aboutImagesGlob)
  .sort(([a], [b]) => naturalSort(a, b))
  .map(([, mod]) => mod.default);
