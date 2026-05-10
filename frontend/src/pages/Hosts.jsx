import { useEffect, useState } from 'react';
import api from '../services/api';
import SectionTitle from '../components/SectionTitle';
import HostCard from '../components/HostCard';

const LoadingSkeleton = () => (
  <div className="bg-card rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col w-full h-[400px]">
    <div className="w-full h-2/3 bg-gray-200/50 animate-pulse"></div>
    <div className="p-6 flex flex-col flex-grow gap-4">
      <div className="flex justify-between items-center">
        <div className="h-6 w-1/3 bg-gray-200 animate-pulse rounded"></div>
        <div className="h-6 w-1/4 bg-gray-200 animate-pulse rounded"></div>
      </div>
      <div className="h-4 w-1/2 bg-gray-200 animate-pulse rounded mb-auto"></div>
      <div className="h-10 w-full bg-gray-200 animate-pulse rounded-xl"></div>
    </div>
  </div>
);

const Hosts = () => {
  const [hosts, setHosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchHosts = async () => {
      try {
        const { data } = await api.get('/hosts');
        setHosts(data);
      } catch (error) {
        console.error('Failed to fetch hosts', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHosts();
  }, []);

  return (
    <div className="ui-section">
      <SectionTitle pill="Talent" title="Popular Hosts" subtext="Discover the most active and talented broadcasters in our global network." />
      
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[1,2,3,4,5,6,7,8].map(n => <LoadingSkeleton key={n} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {hosts.length > 0 ? hosts.map(host => (
            <HostCard key={host._id} host={host} />
          )) : (
            <div className="col-span-full text-center text-text-secondary py-16 bg-gray-50 rounded-2xl">No hosts found at this time.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Hosts;
