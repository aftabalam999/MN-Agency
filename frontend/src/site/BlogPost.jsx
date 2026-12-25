import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import useContent from '../hooks/useContent';
import { SwooshTitle } from './parts';
import { PageTop, SectionWrap, RichText } from './blocks';
import { PostCover, PostCards } from './blog';
import { postList, niceDate } from './posts';

// /blog/<name>: one post or meet-up, with its photos.
const BlogPost = () => {
  const { slug } = useParams();
  const { content: c, loading } = useContent('blog');
  const posts = postList(c.posts);
  const index = posts.findIndex((p) => p.slug === slug);
  const post = posts[index];

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!post) {
    if (loading) return <div className="min-h-[60vh] bg-[#f6e3fb]" />;
    return <Navigate to="/blog" replace />;
  }
  const photos = (post.photos || []).filter((p) => p?.image);
  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <PageTop>
        <Link to="/blog" className="font-semibold text-[#5b3c8c] hover:underline">← All posts</Link>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-[#5b5470]">
          {post.category && <span className="rounded-full bg-white/80 px-3 py-1 text-sm font-bold text-mnviolet">{post.category}</span>}
          {post.date && <span>{niceDate(post.date)}</span>}
        </div>
        <SwooshTitle as="h1" text={post.title} className="mt-5 text-4xl leading-tight text-mnink md:text-6xl" />
        {post.excerpt && <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#4b4462] md:text-xl">{post.excerpt}</p>}
      </PageTop>

      <SectionWrap inner="py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          {post.image && <PostCover post={{ ...post, category: '' }} i={index} className="mb-12 aspect-[16/9] rounded-[28px]" />}
          {post.body && <div className="text-lg leading-relaxed text-[#4b4462]"><RichText text={post.body} /></div>}
          {photos.length > 0 && (
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
              {photos.map((p, i) => (
                <a key={i} href={p.image} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl">
                  <img src={p.image} alt={p.caption || ''} className="aspect-square w-full object-cover transition hover:scale-105" loading="lazy" />
                </a>
              ))}
            </div>
          )}
          {!post.body && !photos.length && <p className="text-center text-lg text-[#6d6680]">Photos and details will be added soon.</p>}
        </div>
      </SectionWrap>

      {more.length > 0 && (
        <SectionWrap inner="pb-20 md:pb-28 pt-0">
          <h2 className="mb-8 text-3xl font-black text-mnink">More from the blog</h2>
          <PostCards posts={more} />
        </SectionWrap>
      )}
    </>
  );
};

export default BlogPost;
