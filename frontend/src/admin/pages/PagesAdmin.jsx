import { useEffect, useState, useCallback } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { toast } from 'react-hot-toast';

const PagesAdmin = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editPage, setEditPage] = useState(null);
  const [formData, setFormData] = useState({ title: '', slug: '', content: '', isVisible: true });

  const fetchPages = useCallback(async () => {
    try {
      const { data } = await api.get('/pages');
      setPages(data);
    } catch (err) {
      toast.error('Failed to fetch pages');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editPage) {
        await api.put(`/pages/${editPage._id}`, formData);
        toast.success('Page updated');
      } else {
        await api.post('/pages', formData);
        toast.success('Page created');
      }
      setFormData({ title: '', slug: '', content: '', isVisible: true });
      setEditPage(null);
      fetchPages();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving page');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this page?')) {
      try {
        await api.delete(`/pages/${id}`);
        toast.success('Page deleted');
        fetchPages();
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8 space-y-8">
      <h2 className="text-3xl font-black text-text-primary">Custom Pages</h2>
      
      <Card>
        <h3 className="text-xl font-bold mb-6 text-primary">{editPage ? 'Edit Page' : 'Create New Page'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Title</label>
              <input 
                className="w-full border p-3 rounded-lg" 
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Slug (e.g. about-us)</label>
              <input 
                className="w-full border p-3 rounded-lg" 
                value={formData.slug}
                onChange={e => setFormData({ ...formData, slug: e.target.value })}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Content (Supports HTML)</label>
            <textarea 
              className="w-full border p-3 rounded-lg h-64 font-mono" 
              value={formData.content}
              onChange={e => setFormData({ ...formData, content: e.target.value })}
              required
              placeholder="<h1>Your Content Here</h1>"
            />
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              checked={formData.isVisible}
              onChange={e => setFormData({ ...formData, isVisible: e.target.checked })}
            />
            <label className="text-sm font-bold">Visible on site</label>
          </div>
          <div className="flex gap-4">
            <Button type="submit">{editPage ? 'Update' : 'Create'} Page</Button>
            {editPage && (
              <Button type="button" className="bg-gray-500" onClick={() => {
                setEditPage(null);
                setFormData({ title: '', slug: '', content: '', isVisible: true });
              }}>Cancel</Button>
            )}
          </div>
        </form>
      </Card>

      <Card>
        <h3 className="text-xl font-bold mb-6">Existing Pages</h3>
        <div className="divide-y">
          {pages.map(page => (
            <div key={page._id} className="py-4 flex justify-between items-center">
              <div>
                <div className="font-black text-text-primary">{page.title}</div>
                <div className="text-sm text-text-secondary">/{page.slug}</div>
              </div>
              <div className="flex gap-2">
                <Button className="h-10 px-4 bg-primary/10 !text-primary hover:bg-primary/20" onClick={() => {
                  setEditPage(page);
                  setFormData({ title: page.title, slug: page.slug, content: page.content, isVisible: page.isVisible });
                }}>Edit</Button>
                <Button className="h-10 px-4 bg-red-50 !text-red-500 hover:bg-red-100" onClick={() => handleDelete(page._id)}>Delete</Button>
              </div>
            </div>
          ))}
          {pages.length === 0 && <div className="py-8 text-center text-text-secondary italic">No custom pages yet.</div>}
        </div>
      </Card>
    </div>
  );
};

export default PagesAdmin;
