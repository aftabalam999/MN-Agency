/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState, useCallback } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ImageUploader from '../../components/ImageUploader';

const HostsAdmin = () => {
  const [hosts, setHosts] = useState([]);
  const [formData, setFormData] = useState({ name: '', image: '', category: '', price: 0 });
  const [loading, setLoading] = useState(false);

  const fetchHosts = useCallback(async () => {
    try { const { data } = await api.get('/hosts'); setHosts(data); } 
    catch (err) { console.error(err); }
  }, []);

  useEffect(() => { fetchHosts(); }, [fetchHosts]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/hosts', formData);
      setFormData({ name: '', image: '', category: '', price: 0 });
      fetchHosts();
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this host?')) {
      try { await api.delete(`/hosts/${id}`); fetchHosts(); }
      catch (err) { console.error(err); }
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-text-primary mb-8">Manage Hosts</h1>
      <Card className="mb-8">
        <h3 className="text-xl font-bold mb-4">Add New Host</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="border p-3 rounded-lg" />
          <ImageUploader value={formData.image} onChange={(url) => setFormData({...formData, image: url})} placeholder="Image URL" />
          <input type="text" placeholder="Category" required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="border p-3 rounded-lg" />
          <input type="number" placeholder="Price" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="border p-3 rounded-lg" />
          <div className="md:col-span-2">
            <Button type="submit" disabled={loading}>Add Host</Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-text-secondary">
                <th className="p-4">Name</th><th className="p-4">Category</th><th className="p-4">Price</th><th className="p-4">Status</th><th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {hosts.map(host => (
                <tr key={host._id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium">{host.name}</td>
                  <td className="p-4">{host.category}</td>
                  <td className="p-4">${host.price}</td>
                  <td className="p-4 capitalize">{host.status}</td>
                  <td className="p-4">
                    <button onClick={() => handleDelete(host._id)} className="text-red-500 font-semibold hover:text-red-700">Delete</button>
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
export default HostsAdmin;
