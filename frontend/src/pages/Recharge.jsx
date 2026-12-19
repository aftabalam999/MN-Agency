import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import useContent, { waLink } from '../hooks/useContent';
import { PageHero, Band, Empty, LoadingGrid } from '../components/ui';
import pastel from '../components/pastel';

// Plans are added in Admin → Recharge plans; the page text in Admin → Site content → Recharge page.
const Recharge = () => {
  const { content: c, global } = useContent('page_recharge');
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/recharge-plans')
      .then(({ data }) => setApps(Array.isArray(data) ? data : []))
      .catch((err) => console.error('Failed to fetch recharge plans', err))
      .finally(() => setLoading(false));
  }, []);

  const fmt = (n) => Number(n || 0).toLocaleString();

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero pill={c.pill} title={c.title} subtitle={c.subtitle} />
      <Band>
        {c.note && <p className="mb-10 max-w-3xl rounded-2xl bg-mnblush px-5 py-4 text-text-primary">{c.note}</p>}
        {loading ? (
          <LoadingGrid count={4} className="sm:grid-cols-2 lg:grid-cols-4" h="h-56" />
        ) : apps.length === 0 ? (
          <div className="grid"><Empty>{c.emptyText}</Empty></div>
        ) : (
          <div className="space-y-14">
            {apps.map((app, a) => (
              <div key={app._id}>
                <h2 className="mb-6 text-2xl font-black text-text-primary md:text-3xl">{app.appName}</h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {(app.plans || []).map((plan, i) => {
                    const link = waLink(global.whatsapp, `Hi, I want to buy ${fmt(plan.coins)} coins for ${app.appName} (${c.currency}${plan.price}).`);
                    return (
                      <div key={i} className={`flex flex-col rounded-3xl p-6 ${pastel[(a + i) % pastel.length]}`}>
                        <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
                          <circle cx="24" cy="24" r="18" fill="#ff8a1f" /><circle cx="24" cy="24" r="13" fill="#ffb35c" />
                          <path d="M24 16v16M20 19.5h6a2.5 2.5 0 0 1 0 5h-4a2.5 2.5 0 0 0 0 5h6" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                        </svg>
                        <div className="mt-4 text-3xl font-black text-text-primary">{fmt(plan.coins)}</div>
                        <div className="text-text-secondary">coins</div>
                        <div className="mt-4 text-2xl font-black text-mnpink">{c.currency}{plan.price}</div>
                        {link ? (
                          <a href={link} target="_blank" rel="noopener noreferrer"
                            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-gradient-to-r from-mnpink to-mnorange px-4 font-bold text-white">
                            {c.buyText}
                          </a>
                        ) : (
                          <Link to="/contact" className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-white px-4 font-bold text-mnpink">Contact us to buy</Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </Band>
    </div>
  );
};

export default Recharge;
