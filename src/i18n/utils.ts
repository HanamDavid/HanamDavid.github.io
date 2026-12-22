import { ui, defaultLang, languages, type Lang, type UIKey } from './ui';

export function isLang(value: string | undefined): value is Lang {
  return !!value && value in languages;
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return isLang(first) ? first : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Localized URL segment for every top-level section. */
export const routes = {
  home: { en: '', es: '' },
  work: { en: 'work', es: 'trabajo' },
  architecture: { en: 'architecture', es: 'arquitectura' },
  about: { en: 'about', es: 'sobre-mi' },
  atelier: { en: 'atelier', es: 'atelier' },
  blog: { en: 'blog', es: 'blog' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

/** Prefixes a root-relative path with the locale (the default locale has no prefix). */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

export function routePath(key: RouteKey, lang: Lang, slug?: string): string {
  const segment = routes[key][lang];
  const path = segment ? `/${segment}/${slug ? `${slug}/` : ''}` : '/';
  return localizePath(path, lang);
}

/** The same route in every locale, for hreflang and the language switch. */
export function routeAlternates(key: RouteKey, slug?: string): Record<Lang, string> {
  return Object.fromEntries(
    (Object.keys(languages) as Lang[]).map((l) => [l, routePath(key, l, slug)]),
  ) as Record<Lang, string>;
}

export const workPath = (slug: string, lang: Lang) => routePath('work', lang, slug);
export const homePath = (lang: Lang, hash = '') => routePath('home', lang) + hash;

/** Content entries live at `<lang>/<slug>.md`; the slug is shared across locales. */
export const slugOf = (id: string) => id.split('/').pop()!;

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Rough reading time from raw Markdown (220 wpm). */
export function readingMinutes(body = ''): number {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
}
