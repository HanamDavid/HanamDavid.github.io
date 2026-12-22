import type { ImageMetadata } from 'astro';
import moon from '../assets/photos/moon.webp';

/**
 * Image shown beside a project or essay. Set `cover` (and `coverAlt`) in the
 * entry's frontmatter to replace it; until then every entry shares the moon.
 */
export function coverFor(entry: { data: { cover?: ImageMetadata } }): ImageMetadata {
  return entry.data.cover ?? moon;
}

/** True when the entry chose its own image rather than the default moon. */
export function hasOwnCover(entry: { data: { cover?: ImageMetadata } }): boolean {
  return Boolean(entry.data.cover);
}
