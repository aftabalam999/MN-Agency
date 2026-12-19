import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import useContent from '../hooks/useContent';
import { SmartLink } from './ui';
import Logo from './Logo';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { content: nav, global } = useContent('nav');
  const items = (nav.items || []).filter((i) => i?.label);

  // Close the mobile menu after moving to another page.
  const [lastPath, setLastPath] = useState(location.pathname);
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const linkClass = ({ isActive }) =>
    `rounded-xl px-3 py-2 text-[15px] font-semibold transition ${isActive ? 'bg-white text-mnpink' : 'text-text-secondary hover:bg-white/70 hover:text-text-primary'}`;

  const renderItem = (item, cls) =>
    /^https?:/.test(item.path) ? (
      <a key={item.label} href={item.path} target="_blank" rel="noopener noreferrer" className={cls({ isActive: false })}>{item.label}</a>
    ) : (
      <NavLink key={item.label} to={item.path || '/'} end={item.path === '/'} className={cls}>{item.label}</NavLink>
    );

  return (
    <header className="sticky top-0 z-[100] border-b border-mnline bg-[#fff0f7]/90 backdrop-blur-md">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 md:px-8" aria-label="Main">
        <Logo global={global} />

        <div className="hidden items-center gap-1 lg:flex">
          {items.map((item) => renderItem(item, linkClass))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {nav.showSignIn && <Link to="/admin/login" className="text-sm font-semibold text-text-secondary hover:text-text-primary">Sign in</Link>}
          {nav.ctaText && (
            <SmartLink to={nav.ctaLink} className="inline-flex min-h-[44px] items-center rounded-xl bg-gradient-to-r from-mnpink to-mnorange px-5 font-bold text-white">
              {nav.ctaText}
            </SmartLink>
          )}
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-xl text-text-primary hover:bg-white lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" viewBox="0 0 24 24">
            {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[72px] z-[105] overflow-y-auto bg-white lg:hidden">
          <div className="flex min-h-full flex-col gap-2 p-4">
            {items.map((item) =>
              renderItem(item, ({ isActive }) => `rounded-2xl px-4 py-3.5 text-xl font-bold ${isActive ? 'bg-mnblush text-mnpink' : 'text-text-primary'}`),
            )}
            <div className="mt-auto grid gap-3 pt-6">
              {nav.ctaText && (
                <SmartLink to={nav.ctaLink} className="inline-flex min-h-[56px] items-center justify-center rounded-2xl bg-gradient-to-r from-mnpink to-mnorange text-lg font-bold text-white">
                  {nav.ctaText}
                </SmartLink>
              )}
              {nav.showSignIn && <Link to="/admin/login" className="py-3 text-center font-semibold text-text-secondary">Sign in to admin</Link>}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
