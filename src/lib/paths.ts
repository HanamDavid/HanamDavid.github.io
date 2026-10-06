import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { slugOf } from '../i18n/utils';
import { getPosts } from './blog';

/** Static paths for case-study pages in one locale, with the locales each slug exists in. */
export async function getStaticWorkPaths(lang: Lang) {
  const all = await getCollection('works');
  const works = all.filter((w) => w.data.lang === lang).sort((a, b) => a.data.order - b.data.order);

  return works.map((work, index) => {
    const slug = slugOf(work.id);
    const available = all.filter((w) => slugOf(w.id) === slug).map((w) => w.data.lang);
    return {
      params: { slug },
      props: { work, index, available, prev: works[index - 1], next: works[index + 1] },
    };
  });
}

/** Static paths for journal entries; prev = newer, next = older. */
export async function getStaticPostPaths(lang: Lang) {
  const [posts, all] = await Promise.all([getPosts(lang), getCollection('blog', ({ data }) => !data.draft)]);
  return posts.map((post, i) => {
    const slug = slugOf(post.id);
    const available = all.filter((p) => slugOf(p.id) === slug).map((p) => p.data.lang);
    return { params: { slug }, props: { post, prev: posts[i + 1], next: posts[i - 1], available } };
  });
}
