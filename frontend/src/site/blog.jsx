import { Link } from 'react-router-dom';
import { niceDate } from './posts';

// Cards for blog posts and meet-ups.

const coverTones = ['from-[#b07cff] to-[#ff8fcf]', 'from-[#ff9ac9] to-[#ffc38a]', 'from-[#8fd3ff] to-[#b07cff]', 'from-[#ffc38a] to-[#ff7eb6]'];

export const PostCover = ({ post, i = 0, className = 'aspect-[16/10]' }) => (
  <div className={`relative overflow-hidden ${className}`}>
    {post.image ? (
      <img src={post.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
    ) : (
      <div className={`grid h-full w-full place-items-center bg-gradient-to-br p-6 text-center ${coverTones[i % coverTones.length]}`}>
        <span className="text-2xl font-black leading-tight text-white md:text-3xl">{post.title}</span>
      </div>
    )}
    {post.category && <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-mnviolet">{post.category}</span>}
  </div>
);

export const PostCards = ({ posts = [] }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
    {posts.map((post, i) => (
      <Link key={post.slug} to={`/blog/${post.slug}`} className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-[#efe7f6] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(155,44,245,.45)]">
        <PostCover post={post} i={i} />
        <div className="flex flex-grow flex-col p-6">
          {post.date && <span className="text-sm text-[#8a829b]">{niceDate(post.date)}</span>}
          <h3 className="mt-1 text-xl font-bold text-mnink md:text-2xl">{post.title}</h3>
          {post.excerpt && <p className="mt-2 flex-grow leading-relaxed text-[#4b4462]">{post.excerpt}</p>}
          <span className="mt-4 font-bold text-mnviolet group-hover:underline">Read more →</span>
        </div>
      </Link>
    ))}
  </div>
);
