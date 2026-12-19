import { useEffect, useState } from 'react';
import api from '../services/api';
import useContent from '../hooks/useContent';
import HostCard from '../components/HostCard';
import { PageHero, Band, Empty, LoadingGrid, CtaBand } from '../components/ui';

// Hosts are added in Admin → Hosts; the page text in Admin → Site content → Hosts page.
const Hosts = () => {
  const { content: c } = useContent('page_hosts');
  const [hosts, setHosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    api.get('/hosts')
      .then(({ data }) => setHosts(Array.isArray(data) ? data.filter((h) => h.isActive !== false) : []))
      .catch((err) => console.error('Failed to fetch hosts', err))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(hosts.map((h) => h.category).filter(Boolean))];
  const shown = filter === 'All' ? hosts : hosts.filter((h) => h.category === filter);

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero pill={c.pill} title={c.title} subtitle={c.subtitle} />
      <Band>
        {categories.length > 2 && (
          <div className="mb-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter by category">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)} aria-pressed={filter === cat}
                className={`min-h-[44px] rounded-full border-2 px-5 font-semibold transition ${filter === cat ? 'border-transparent bg-gradient-to-r from-mnpink to-mnorange text-white' : 'border-mnline text-text-primary hover:border-mnpink'}`}>
                {cat}
              </button>
            ))}
          </div>
        )}
        {loading ? (
          <LoadingGrid count={8} className="sm:grid-cols-2 lg:grid-cols-4" h="h-96" />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shown.length > 0 ? shown.map((host) => <HostCard key={host._id} host={host} />) : <Empty>{c.emptyText}</Empty>}
          </div>
        )}
      </Band>
      <CtaBand title={c.ctaTitle} text={c.ctaText} button={c.ctaButton} />
    </div>
  );
};

export default Hosts;
