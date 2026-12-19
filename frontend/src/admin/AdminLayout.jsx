import { useState } from 'react';
import { Navigate, Outlet, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import useContent from '../hooks/useContent';

const icon = {
  dashboard: 'M3 12l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  content: 'M4 5h16M4 10h16M4 15h10M4 20h7M17 14l4 4-4 4',
  pages: 'M7 3h7l5 5v13H7zM14 3v5h5',
  hosts: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  services: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  recharge: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4',
  meetup: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  contacts: 'M3 6h18v12H3zM3 7l9 6 9-6',
};

const nav = [
  { group: 'Overview', links: [{ name: 'Dashboard', path: '/admin/dashboard', icon: 'dashboard' }] },
  { group: 'Website', links: [
    { name: 'Site content', path: '/admin/settings', icon: 'content' },
    { name: 'Custom pages', path: '/admin/pages', icon: 'pages' },
  ] },
  { group: 'Agency data', links: [
    { name: 'Hosts', path: '/admin/hosts', icon: 'hosts' },
    { name: 'Services', path: '/admin/services', icon: 'services' },
    { name: 'Recharge plans', path: '/admin/recharge', icon: 'recharge' },
    { name: 'Meetups', path: '/admin/meetup', icon: 'meetup' },
    { name: 'Messages', path: '/admin/contacts', icon: 'contacts' },
  ] },
];

const Icon = ({ name }) => (
  <svg className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d={icon[name]} />
  </svg>
);

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { global } = useContent();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(location.pathname);
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setOpen(false);
  }

  let adminInfo = null;
  try { adminInfo = JSON.parse(localStorage.getItem('adminInfo')); } catch { adminInfo = null; }
  if (!adminInfo?.token) return <Navigate to="/admin/login" replace />;

  const logout = () => {
    localStorage.removeItem('adminInfo');
    navigate('/admin/login');
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-mnpink to-mnorange text-xs font-black text-white">{String(global.name1).slice(0, 3)}</span>
        <span className="font-black text-white">{global.name1} admin</span>
      </div>
      <nav className="flex-grow overflow-y-auto p-3" aria-label="Admin">
        {nav.map((g) => (
          <div key={g.group} className="mb-4">
            <div className="mb-1 px-3 text-xs font-bold text-[#a993b3]">{g.group}</div>
            {g.links.map((l) => (
              <NavLink key={l.path} to={l.path}
                className={({ isActive }) => `flex min-h-[44px] items-center gap-3 rounded-xl px-3 font-semibold transition ${isActive ? 'bg-gradient-to-r from-mnpink to-mnorange text-white' : 'text-[#e9d6f0] hover:bg-white/10'}`}>
                <Icon name={l.icon} />{l.name}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="grid gap-1 border-t border-white/10 p-3">
        <Link to="/" target="_blank" className="flex min-h-[44px] items-center rounded-xl px-3 font-semibold text-[#e9d6f0] hover:bg-white/10">View website ↗</Link>
        <div className="truncate px-3 py-1 text-sm text-[#a993b3]">{adminInfo.email || adminInfo.name}</div>
        <button onClick={logout} className="min-h-[44px] rounded-xl px-3 text-left font-semibold text-[#ffb3c8] hover:bg-white/10">Log out</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#faf6fb]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-[#1a0820] lg:block">{sidebar}</aside>

      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-mnline bg-white px-4 lg:hidden">
        <span className="font-black text-text-primary">{global.name1} admin</span>
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-xl hover:bg-mnblush">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button className="absolute inset-0 bg-black/40" aria-label="Close menu" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-[#1a0820]">{sidebar}</aside>
        </div>
      )}

      <main className="min-w-0 p-4 md:p-8 lg:ml-64">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
