import { useEffect, useState } from 'react';
import api from '../services/api';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await api.get('/services');
        setServices(data);
      } catch (error) {
        console.error('Failed to fetch services', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="ui-section">
      <SectionTitle pill="Platforms" title="Our Services" subtext="Join top live streaming platforms through our exclusive agency links." />
      {loading ? (
        <div className="text-center py-20 font-medium text-text-secondary">Loading services...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.length > 0 ? services.map(service => (
            <ServiceCard key={service._id} service={service} />
          )) : (
            <div className="col-span-full text-center text-text-secondary py-10">No services available right now.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Services;
