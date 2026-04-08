import { useEffect, useState } from 'react';
import api from '../services/api';
import SectionTitle from '../components/SectionTitle';
import BlogCard from '../components/BlogCard';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await api.get('/blogs');
        setBlogs(data);
      } catch (error) {
        console.error('Failed to fetch blogs', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="ui-section">
      <SectionTitle pill="News" title="Latest Articles" subtext="Get tips, announcements, and updates directly from our agency." />
      {loading ? (
        <div className="text-center py-20 font-medium text-text-secondary">Loading latest news...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.length > 0 ? blogs.map(blog => (
            <BlogCard key={blog._id} blog={blog} />
          )) : (
             <div className="col-span-full text-center text-text-secondary py-10">No articles published yet.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Blog;
