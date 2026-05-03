/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState, useCallback } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ImageUploader from '../../components/ImageUploader';

const BlogAdmin = () => {
  const [blogs, setBlogs] = useState([]);
  const [formData, setFormData] = useState({ title: '', image: '', description: '' });

  const fetchBlogs = useCallback(async () => {
    try { const { data } = await api.get('/blogs'); setBlogs(data); } 
    catch (err) { console.error(err); }
  }, []);

  useEffect(() => { fetchBlogs(); }, [fetchBlogs]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/blogs', formData);
      setFormData({ title: '', image: '', description: '' });
      fetchBlogs();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this blog post?')) {
      try { await api.delete(`/blogs/${id}`); fetchBlogs(); }
      catch (err) { console.error(err); }
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-text-primary mb-8">Manage Blogs</h1>
      <Card className="mb-8">
        <h3 className="text-xl font-bold mb-4">Post New Article</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Blog Title" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="border p-3 rounded-lg" />
          <ImageUploader value={formData.image} onChange={(url) => setFormData({...formData, image: url})} placeholder="Image URL" />
          <textarea placeholder="Article Content" rows="4" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="border p-3 rounded-lg md:col-span-2"></textarea>
          <div className="md:col-span-2">
            <Button type="submit">Publish Article</Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-text-secondary">
                <th className="p-4">Title</th><th className="p-4">Date</th><th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map(blog => (
                <tr key={blog._id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium max-w-sm truncate">{blog.title}</td>
                  <td className="p-4">{new Date(blog.createdAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <button onClick={() => handleDelete(blog._id)} className="text-red-500 font-semibold hover:text-red-700">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
export default BlogAdmin;
