import type { ImageMetadata } from 'astro';
import moon from '../assets/photos/moon.webp';

/**
 * Image shown beside a project or essay. Set `cover` (and `coverAlt`) in the
 * entry's frontmatter to replace it; until then every entry shares the moon.
 */
export function coverFor(entry: { data: { cover?: ImageMetadata } }): ImageMetadata {
  return entry.data.cover ?? moon;
}

/** Keeps the subject in view inside the small crops. The moon uses each frame's own position. */
export function coverStyle(entry: { data: { cover?: ImageMetadata; coverFocus?: string } }): string | undefined {
  return entry.data.cover ? `--focus:${entry.data.coverFocus ?? '50% 50%'}` : undefined;
}
