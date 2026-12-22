import type { RouteKey } from '../i18n/utils';
import type { UIKey } from '../i18n/ui';

export interface Chapter {
  key: RouteKey | 'contact';
  numeral: string;
  title: UIKey;
  desc: UIKey;
}

/** The site's table of contents: drives the header, the home index and prev/next links. */
export const chapters: Chapter[] = [
  { key: 'work', numeral: 'I', title: 'nav.works', desc: 'chapter.work.desc' },
  { key: 'architecture', numeral: 'II', title: 'nav.architecture', desc: 'chapter.architecture.desc' },
  { key: 'about', numeral: 'III', title: 'nav.about', desc: 'chapter.about.desc' },
  { key: 'atelier', numeral: 'IV', title: 'nav.atelier', desc: 'chapter.atelier.desc' },
  { key: 'blog', numeral: 'V', title: 'nav.blog', desc: 'chapter.blog.desc' },
  { key: 'contact', numeral: 'VI', title: 'nav.contact', desc: 'chapter.contact.desc' },
];

export const pageChapters = chapters.filter((c): c is Chapter & { key: RouteKey } => c.key !== 'contact');
