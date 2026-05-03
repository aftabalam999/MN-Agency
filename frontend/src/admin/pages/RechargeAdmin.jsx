/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState, useCallback } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';

const RechargeAdmin = () => {
  const [recharges, setRecharges] = useState([]);
  const [formData, setFormData] = useState({ appName: '', price: 0, coins: 0 });

  const fetchRecharges = useCallback(async () => {
    try { const { data } = await api.get('/recharge-plans'); setRecharges(data); } 
    catch (err) { console.error(err); }
  }, []);

  useEffect(() => { fetchRecharges(); }, [fetchRecharges]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/recharge-plans', {
        appName: formData.appName,
        plans: [{ price: formData.price, coins: formData.coins }]
      });
      setFormData({ appName: '', price: 0, coins: 0 });
      fetchRecharges();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this App Plan group?')) {
      try { await api.delete(`/recharge-plans/${id}`); fetchRecharges(); }
      catch (err) { console.error(err); }
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-text-primary mb-8">Manage Recharge Plans</h1>
      <Card className="mb-8">
        <h3 className="text-xl font-bold mb-4">Add New App Plan Group</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input type="text" placeholder="App Name" required value={formData.appName} onChange={e => setFormData({...formData, appName: e.target.value})} className="border p-3 rounded-lg" />
          <input type="number" placeholder="Price ($)" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="border p-3 rounded-lg" />
          <input type="number" placeholder="Coins Quantity" required value={formData.coins} onChange={e => setFormData({...formData, coins: e.target.value})} className="border p-3 rounded-lg" />
          <div className="md:col-span-3">
            <Button type="submit">Add Recharge Group</Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-text-secondary">
                <th className="p-4">App Name</th><th className="p-4">Total Plans</th><th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recharges.map(item => (
                <tr key={item._id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium">{item.appName}</td>
                  <td className="p-4">{item.plans?.length || 0}</td>
                  <td className="p-4">
                    <button onClick={() => handleDelete(item._id)} className="text-red-500 font-semibold hover:text-red-700">Delete Group</button>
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
export default RechargeAdmin;
