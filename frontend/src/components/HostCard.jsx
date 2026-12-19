const statusStyle = {
  live: 'bg-mnpink text-white',
  busy: 'bg-mnorange text-white',
  available: 'bg-[#12b886] text-white',
};

const HostCard = ({ host }) => (
  <div className="group overflow-hidden rounded-3xl bg-white ring-1 ring-mnline transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(59,13,74,0.45)]">
    <div className="relative aspect-[4/5] overflow-hidden bg-mnblush">
      {host?.image ? (
        <img src={host.image} alt={host.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      ) : (
        <div className="grid h-full place-items-center text-6xl font-black text-mnpink">{String(host?.name || '?')[0]}</div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
      {host?.status && (
        <span className={`absolute left-3 top-3 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyle[host.status] || 'bg-white text-text-primary'}`}>
          {host.status === 'live' && <span className="h-2 w-2 rounded-full bg-white motion-safe:animate-pulse" />}
          {host.status}
        </span>
      )}
      <div className="absolute inset-x-4 bottom-4 text-white">
        <h3 className="text-xl font-black">{host?.name}</h3>
        {host?.category && <p className="text-sm text-white/85">{host.category}</p>}
      </div>
    </div>
    {Number(host?.price) > 0 && (
      <div className="flex items-center justify-between px-4 py-3 text-sm">
        <span className="text-text-secondary">From</span>
        <span className="font-black text-mnpink">${host.price}</span>
      </div>
    )}
  </div>
);

export default HostCard;
