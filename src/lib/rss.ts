import rss from '@astrojs/rss';
import type { Lang } from '../i18n/ui';
import { routePath, slugOf, useTranslations } from '../i18n/utils';
import { site } from '../data/site';
import { getPosts } from './blog';

export async function journalFeed(lang: Lang, origin: URL) {
  const t = useTranslations(lang);
  const posts = await getPosts(lang);
  return rss({
    title: `${site.name} — ${t('nav.blog')}`,
    description: t('blog.intro'),
    site: origin,
    customData: `<language>${lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: routePath('blog', lang, slugOf(post.id)),
      categories: post.data.tags,
    })),
  });
}
