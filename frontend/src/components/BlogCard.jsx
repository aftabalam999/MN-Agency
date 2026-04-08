const BlogCard = ({ blog }) => {
  return (
    <div className="bg-card rounded-2xl shadow-card overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex flex-col group">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={blog?.image || 'https://via.placeholder.com/600x400'} 
          alt={blog?.title || 'Blog Post'} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-primary mb-3 tracking-wider uppercase">
          {blog?.createdAt ? new Date(blog.createdAt).toLocaleDateString() : 'Recent'}
        </span>
        <h3 className="text-xl font-bold text-text-primary mb-3 line-clamp-2 leading-snug">
          {blog?.title || 'Amazing Blog Title Goes Here'}
        </h3>
        <p className="text-text-secondary mb-6 line-clamp-3 leading-relaxed">
          {blog?.description || 'This represents the placeholder description for block content when data is unavailable natively passed to the card.'}
        </p>
        <button className="mt-auto text-primary font-semibold hover:text-[#239B8F] transition-colors self-start inline-flex items-center gap-2">
          Read Article <span>&rarr;</span>
        </button>
      </div>
    </div>
  );
};

export default BlogCard;
