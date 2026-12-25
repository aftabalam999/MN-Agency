import { useEffect } from 'react';
import useContent from '../hooks/useContent';
import { SwooshTitle } from './parts';
import { PageTop, SectionWrap } from './blocks';
import { PostCards } from './blog';
import { postList } from './posts';

// /blog: every post and meet-up.
const BlogPage = () => {
  const { content: c } = useContent('blog');
  const posts = postList(c.posts);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <PageTop>
        <SwooshTitle as="h1" text={c.title} className="text-4xl leading-tight text-mnink md:text-6xl" />
        {c.text && <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#4b4462] md:text-xl">{c.text}</p>}
      </PageTop>
      <SectionWrap inner="py-16 md:py-20">
        {posts.length ? <PostCards posts={posts} /> : <p className="text-center text-lg text-[#6d6680]">Posts will appear here soon.</p>}
      </SectionWrap>
    </>
  );
};

export default BlogPage;
