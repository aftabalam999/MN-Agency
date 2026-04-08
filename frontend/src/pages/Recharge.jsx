import { useEffect, useState } from 'react';
import api from '../services/api';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const Recharge = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const { data } = await api.get('/recharge-plans');
        setPlans(data);
      } catch (error) {
        console.error('Failed to fetch recharge plans', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <div className="ui-section">
      <SectionTitle pill="Shop" title="Recharge Plans" subtext="Purchase coins securely for your favorite applications." />
      {loading ? (
        <div className="text-center py-20 font-medium text-text-secondary">Loading plans...</div>
      ) : (
        <div className="space-y-12">
          {plans.length > 0 ? plans.map(app => (
            <div key={app._id}>
              <h3 className="text-2xl font-bold text-text-primary mb-6 border-b border-gray-100 pb-2">{app.appName}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {app.plans.map((plan, idx) => (
                  <Card key={idx} className="flex flex-col items-center justify-center text-center p-8">
                    <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" /><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" /></svg>
                    </div>
                    <span className="text-3xl font-extrabold text-text-primary mb-1">{plan.coins}</span>
                    <span className="text-sm font-medium text-text-secondary mb-6 uppercase tracking-wider">Coins</span>
                    <Button variant="outline" className="w-full">Buy ${plan.price}</Button>
                  </Card>
                ))}
              </div>
            </div>
          )) : (
            <div className="text-center text-text-secondary py-10">No recharge plans available right now.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Recharge;
