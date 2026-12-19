import { useState } from 'react';

const CopyRow = ({ label, value }) => {
  const [copied, setCopied] = useState(false);
  if (!value) return null;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard not allowed: the ID is still visible to copy by hand */
    }
  };
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-mnblush px-4 py-2.5">
      <div className="min-w-0">
        <div className="text-xs text-text-secondary">{label}</div>
        <div className="truncate font-bold text-text-primary">{value}</div>
      </div>
      <button onClick={copy} className="min-h-[40px] flex-none rounded-xl bg-white px-3 text-sm font-bold text-mnpink">
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
};

const ServiceCard = ({ service, joinText = 'Join now' }) => (
  <div className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-mnline transition hover:shadow-[0_24px_40px_-24px_rgba(59,13,74,0.45)]">
    <div className="mb-5 flex items-center gap-4">
      <div className="grid h-16 w-16 flex-none place-items-center overflow-hidden rounded-2xl bg-mnblush">
        {service?.logo ? <img src={service.logo} alt="" className="h-full w-full object-contain p-1.5" /> : <span className="text-2xl font-black text-mnpink">{String(service?.name || '?')[0]}</span>}
      </div>
      <h3 className="text-xl font-black text-text-primary">{service?.name}</h3>
    </div>
    <div className="grid gap-2.5">
      <CopyRow label="Agency ID" value={service?.agencyId} />
      <CopyRow label="Coin seller ID" value={service?.coinSellerId} />
    </div>
    {service?.joinLink && (
      <a href={service.joinLink} target="_blank" rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-[50px] items-center justify-center rounded-2xl bg-gradient-to-r from-mnpink to-mnorange px-6 font-bold text-white">
        {joinText}
      </a>
    )}
  </div>
);

export default ServiceCard;
