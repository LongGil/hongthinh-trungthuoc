/**
 * Helper to auto-load wedding photos from src/assets/gallery/
 * Provides automatic fallback to sample editorial photos in weddingConfig.ts.
 */
import {GalleryPhoto} from '@/src/weddingConfig';

export function getAutoGalleryPhotos(): GalleryPhoto[] {
  // When local photos are dropped into src/assets/gallery/, they can be mapped here
  // or fall back cleanly to curated photos in weddingConfig.ts.
  return [];
}
