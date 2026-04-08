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
  const [filteredHosts, setFilteredHosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Custom Filters
  const [category, setCategory] = useState('All');
  const [priceSort, setPriceSort] = useState('none');

  useEffect(() => {
    const fetchHosts = async () => {
      try {
        const { data } = await api.get('/hosts');
        setHosts(data);
        setFilteredHosts(data);
      } catch (error) {
        console.error('Failed to fetch hosts', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHosts();
  }, []);

  useEffect(() => {
    let result = [...hosts];
    
    // Process Category Dropdown
    if (category !== 'All') {
      result = result.filter(h => h.category?.toLowerCase() === category.toLowerCase());
    }
    
    // Process Price Sorting Switch
    if (priceSort === 'lowToHigh') {
      result.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'highToLow') {
      result.sort((a, b) => b.price - a.price);
    }
    
    setFilteredHosts(result);
  }, [category, priceSort, hosts]);

  const categories = ['All', ...new Set(hosts.map(h => h.category).filter(Boolean))];

  return (
    <div className="ui-section">
      <SectionTitle pill="Talent" title="Popular Hosts" subtext="Discover the most active and talented broadcasters in our global network." />
      
      {/* Filtering Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10 bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-sm font-semibold text-text-secondary whitespace-nowrap">Filter by:</span>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-background/50 border border-gray-100 text-sm font-medium text-text-primary rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
          >
            {categories.map((cat, idx) => <option key={idx} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-sm font-semibold text-text-secondary whitespace-nowrap">Sort by:</span>
          <select 
            value={priceSort} 
            onChange={(e) => setPriceSort(e.target.value)}
            className="w-full bg-background/50 border border-gray-100 text-sm font-medium text-text-primary rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
          >
            <option value="none">Default Matches</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[1,2,3,4,5,6,7,8].map(n => <LoadingSkeleton key={n} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredHosts.length > 0 ? filteredHosts.map(host => (
            <HostCard key={host._id} host={host} />
          )) : (
            <div className="col-span-full text-center text-text-secondary py-16 bg-gray-50 rounded-2xl">No hosts found matching your specific filtering criteria.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Hosts;
