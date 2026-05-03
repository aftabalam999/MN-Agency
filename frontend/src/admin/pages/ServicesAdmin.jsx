/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState, useCallback } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ImageUploader from '../../components/ImageUploader';

const ServicesAdmin = () => {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({ name: '', logo: '', agencyId: '', coinSellerId: '', joinLink: '' });

  const fetchServices = useCallback(async () => {
    try { const { data } = await api.get('/services'); setServices(data); } 
    catch (err) { console.error(err); }
  }, []);

  useEffect(() => { fetchServices(); }, [fetchServices]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/services', formData);
      setFormData({ name: '', logo: '', agencyId: '', coinSellerId: '', joinLink: '' });
      fetchServices();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this service?')) {
      try { await api.delete(`/services/${id}`); fetchServices(); }
      catch (err) { console.error(err); }
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-text-primary mb-8">Manage Services</h1>
      <Card className="mb-8">
        <h3 className="text-xl font-bold mb-4">Add New Service</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="App Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="border p-3 rounded-lg" />
          <ImageUploader value={formData.logo} onChange={(url) => setFormData({...formData, logo: url})} placeholder="Logo URL" />
          <input type="text" placeholder="Agency ID" required value={formData.agencyId} onChange={e => setFormData({...formData, agencyId: e.target.value})} className="border p-3 rounded-lg" />
          <input type="text" placeholder="Coin Seller ID" required value={formData.coinSellerId} onChange={e => setFormData({...formData, coinSellerId: e.target.value})} className="border p-3 rounded-lg" />
          <input type="url" placeholder="Join Link URL" required value={formData.joinLink} onChange={e => setFormData({...formData, joinLink: e.target.value})} className="border p-3 rounded-lg md:col-span-2" />
          <div className="md:col-span-2">
            <Button type="submit">Add Service</Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-text-secondary">
                <th className="p-4">App Name</th><th className="p-4">Agency ID</th><th className="p-4">Seller ID</th><th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map(service => (
                <tr key={service._id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium">{service.name}</td>
                  <td className="p-4">{service.agencyId}</td>
                  <td className="p-4">{service.coinSellerId}</td>
                  <td className="p-4">
                    <button onClick={() => handleDelete(service._id)} className="text-red-500 font-semibold hover:text-red-700">Delete</button>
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
export default ServicesAdmin;
