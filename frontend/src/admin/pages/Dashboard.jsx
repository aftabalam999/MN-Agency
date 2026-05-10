import { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';

const Dashboard = () => {
  const [stats, setStats] = useState({ hosts: 0, services: 0, meetups: 0, messages: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [hostsRes, servicesRes, meetupsRes, contactsRes] = await Promise.all([
          api.get('/hosts'),
          api.get('/services'),
          api.get('/meetups'),
          api.get('/contacts')
        ]);
        setStats({
          hosts: hostsRes.data.length,
          services: servicesRes.data.length,
          meetups: meetupsRes.data.length,
          messages: contactsRes.data.filter(m => m.status === 'new').length
        });
      } catch (err) {
        console.error("Dashboard Stats Error", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-text-primary mb-8">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:-translate-y-1 transition-transform cursor-default">
          <h3 className="text-text-secondary font-semibold uppercase tracking-wider text-sm mb-2">Total Hosts</h3>
          <p className="text-4xl font-extrabold text-primary">{stats.hosts}</p>
        </Card>
        <Card className="hover:-translate-y-1 transition-transform cursor-default">
          <h3 className="text-text-secondary font-semibold uppercase tracking-wider text-sm mb-2">Active Services</h3>
          <p className="text-4xl font-extrabold text-primary">{stats.services}</p>
        </Card>
        <Card className="hover:-translate-y-1 transition-transform cursor-default">
          <h3 className="text-text-secondary font-semibold uppercase tracking-wider text-sm mb-2">Scheduled Meetups</h3>
          <p className="text-4xl font-extrabold text-primary">{stats.meetups}</p>
        </Card>
        <Card className="hover:-translate-y-1 transition-transform cursor-default">
          <h3 className="text-text-secondary font-semibold uppercase tracking-wider text-sm mb-2">New Messages</h3>
          <p className="text-4xl font-extrabold text-[#F59E0B]">{stats.messages}</p>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
