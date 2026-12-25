import { slugify } from './apps';

// Blog posts and meet-ups, stored in the "blog" content.

export const postList = (posts = []) =>
  posts.filter((p) => p?.title).map((p) => ({ ...p, slug: slugify(p.slug || p.title) }));

export const niceDate = (d) => {
  if (!d) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d).trim());
  if (!m) return d;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

