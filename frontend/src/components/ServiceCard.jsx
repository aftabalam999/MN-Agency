const ServiceCard = ({ service }) => {
  return (
    <div className="bg-card rounded-2xl shadow-card p-6 md:p-8 transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex flex-col items-center text-center">
      <div className="w-24 h-24 rounded-full bg-background mb-6 p-4 shadow-sm flex items-center justify-center overflow-hidden">
        <img 
          src={service?.logo || 'https://via.placeholder.com/150'} 
          alt={service?.name || 'Service'} 
          className="max-w-full max-h-full object-contain" 
        />
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-2">{service?.name || 'Service Name'}</h3>
      <p className="text-sm text-text-secondary mb-6">Agency ID: {service?.agencyId || 'N/A'}</p>
      
      <a 
        href={service?.joinLink || '#'} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="inline-flex items-center justify-center w-full bg-primary text-white rounded-xl px-6 py-3 font-medium transition-all duration-300 ease-in-out hover:opacity-90 hover:shadow-card hover:-translate-y-1 active:translate-y-0 active:shadow-none"
      >
        Join Now
      </a>
    </div>
  );
};

export default ServiceCard;
