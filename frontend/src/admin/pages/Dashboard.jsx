import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import useContent from '../../hooks/useContent';
import { AdminTitle, Panel } from '../ui';

const count = (res) => (Array.isArray(res?.data) ? res.data : []);

const Dashboard = () => {
  const { global } = useContent();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const get = (p) => api.get(p).catch(() => null);
    Promise.all([get('/hosts'), get('/services'), get('/meetups'), get('/contacts'), get('/recharge-plans'), get('/pages')]).then(([h, s, m, c, r, p]) => {
      setStats({
        hosts: count(h).length,
        live: count(h).filter((x) => x.status === 'live').length,
        services: count(s).length,
        meetups: count(m).length,
        messages: count(c).filter((x) => x.status === 'new').length,
        recharge: count(r).length,
        pages: count(p).length,
      });
    });
  }, []);

  const tiles = [
    { label: 'New messages', value: stats?.messages, to: '/admin/contacts', accent: true },
    { label: 'Hosts', value: stats?.hosts, note: stats?.live ? `${stats.live} live now` : null, to: '/admin/hosts' },
    { label: 'Apps', value: stats?.services, to: '/admin/services' },
    { label: 'Recharge apps', value: stats?.recharge, to: '/admin/recharge' },
    { label: 'Meetups', value: stats?.meetups, to: '/admin/meetup' },
    { label: 'Custom pages', value: stats?.pages, to: '/admin/pages' },
  ];

  const quick = [
    { label: 'Edit the home page', to: '/admin/settings?section=page_home' },
    { label: 'Change WhatsApp number and email', to: '/admin/settings?section=global' },
    { label: 'Edit the top menu', to: '/admin/settings?section=nav' },
    { label: 'Add a host', to: '/admin/hosts' },
    { label: 'Add a new page', to: '/admin/pages' },
    { label: 'Edit FAQs', to: '/admin/settings?section=page_help' },
  ];

  return (
    <div>
      <AdminTitle title={`Welcome back${global.owner ? `, ${global.owner}` : ''}`} text="Here is what is happening on your website." />
      {!global.whatsapp && (
        <Link to="/admin/settings?section=global" className="mb-6 block rounded-2xl bg-[#fff4dc] px-5 py-4 font-semibold text-text-primary ring-1 ring-mnorange/40">
          Add your WhatsApp number so visitors can reach you. Set it in Site content → Brand and contact →
        </Link>
      )}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.label} to={t.to} className={`rounded-3xl p-5 ring-1 transition hover:-translate-y-0.5 ${t.accent ? 'bg-gradient-to-br from-mnpink to-mnorange text-white ring-transparent' : 'bg-white ring-mnline'}`}>
            <div className={`text-sm font-semibold ${t.accent ? 'text-white/90' : 'text-text-secondary'}`}>{t.label}</div>
            <div className="mt-1 text-4xl font-black">{stats ? t.value : '…'}</div>
            {t.note && <div className="mt-1 text-sm font-semibold text-mnpink">{t.note}</div>}
          </Link>
        ))}
      </div>
      <Panel title="Quick actions">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {quick.map((q) => (
            <Link key={q.to + q.label} to={q.to} className="flex min-h-[52px] items-center justify-between rounded-2xl bg-mnblush/60 px-4 font-semibold text-text-primary hover:bg-mnblush">
              {q.label}<span className="text-mnpink">→</span>
            </Link>
          ))}
        </div>
      </Panel>
    </div>
  );
};

export default Dashboard;
