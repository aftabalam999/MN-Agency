import { useEffect, useState } from 'react';
import api from '../services/api';
import useContent from '../hooks/useContent';
import ServiceCard from '../components/ServiceCard';
import { PageHero, Band, H2, Empty, LoadingGrid, NumberBadge } from '../components/ui';

// Apps are added in Admin → Services; the page text in Admin → Site content → Services page.
const Services = () => {
  const { content: c } = useContent('page_services');
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/services')
      .then(({ data }) => setServices(Array.isArray(data) ? data : []))
      .catch((err) => console.error('Failed to fetch services', err))
      .finally(() => setLoading(false));
  }, []);

  const how = (c.how || []).filter((s) => s?.title);

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero pill={c.pill} title={c.title} subtitle={c.subtitle} />
      <Band>
        {loading ? (
          <LoadingGrid count={3} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.length > 0 ? services.map((s) => <ServiceCard key={s._id} service={s} joinText={c.joinText} />) : <Empty>{c.emptyText}</Empty>}
          </div>
        )}
      </Band>
      {how.length > 0 && (
        <Band tone="blush">
          <H2>{c.howTitle}</H2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {how.map((s, i) => (
              <div key={i} className="rounded-3xl bg-white p-6">
                <NumberBadge n={i + 1} />
                <h3 className="mb-1.5 text-xl font-black text-text-primary">{s.title}</h3>
                <p className="text-text-secondary">{s.text}</p>
              </div>
            ))}
          </div>
        </Band>
      )}
    </div>
  );
};

export default Services;
