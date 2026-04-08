const HostCard = ({ host }) => {
  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'live': return 'text-red-600 bg-red-100';
      case 'busy': return 'text-amber-600 bg-amber-100';
      case 'available': return 'text-green-600 bg-green-100';
      default: return 'text-primary bg-white/90';
    }
  };

  return (
    <div className="bg-card rounded-2xl shadow-card overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex flex-col group">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={host?.image || 'https://via.placeholder.com/400x500'} 
          alt={host?.name || 'Host'} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {host?.status && (
          <div className={`absolute top-4 right-4 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${getStatusColor(host.status)}`}>
            {host.status}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-text-primary">{host?.name || 'Name'}</h3>
          <span className="font-bold text-primary">${host?.price || 0}/hr</span>
        </div>
        <p className="text-text-secondary text-sm mb-4">{host?.category || 'Category'}</p>
        <button className="inline-flex items-center justify-center bg-primary text-white rounded-xl px-4 py-2 mt-auto font-medium transition-all duration-300 hover:opacity-90 hover:shadow-sm">
          View Profile
        </button>
      </div>
    </div>
  );
};

export default HostCard;
