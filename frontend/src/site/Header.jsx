import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useContent from '../hooks/useContent';
import Logo from '../components/Logo';
import { scrollToSection, sectionOf } from './scroll';

// Which menu item is active while scrolling the home page:
// the last part of the page whose top has passed under the header.
const useActiveSection = (enabled) => {
  const [active, setActive] = useState('home');
  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const check = () => {
      frame = 0;
      const parts = [...document.querySelectorAll('[data-nav]')];
      let current = parts[0]?.dataset.nav || 'home';
      for (const el of parts) if (el.getBoundingClientRect().top <= 140) current = el.dataset.nav;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && parts.length) {
        current = parts[parts.length - 1].dataset.nav;
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);
  return active;
};

const Header = () => {
  const { content: menu, global } = useContent('menu');
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === '/';
  const active = useActiveSection(onHome);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) { setLastPath(pathname); setOpen(false); }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = (menu.items || []).filter((i) => i?.label);
  const solid = scrolled || !onHome || open;

  const go = (e, item) => {
    setOpen(false);
    const id = sectionOf(item.path);
    if (!id) return;
    e.preventDefault();
    if (onHome && scrollToSection(id)) {
      window.history.replaceState(null, '', `/#${id}`);
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-colors ${solid ? 'border-b border-[#ece6f2] bg-white/95 backdrop-blur' : 'border-b border-transparent bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 md:h-20 md:px-6" aria-label="Main">
        <Logo global={global} />
        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {items.map((item) => {
            const id = sectionOf(item.path);
            const isActive = id ? onHome && active === id : pathname === item.path || pathname.startsWith(`${item.path}/`);
            const cls = `relative block whitespace-nowrap py-2 text-[14px] font-semibold transition sm:text-base md:text-lg ${isActive ? 'text-mnink' : 'text-[#6d6680] hover:text-mnink'}`;
            const bar = isActive && <span className="absolute -bottom-0.5 left-1/2 h-[3px] w-6 -translate-x-1/2 rounded-full bg-mnink" />;
            return (
              <li key={item.label + item.path}>
                {/^https?:/.test(item.path) ? (
                  <a href={item.path} target="_blank" rel="noopener noreferrer" className={cls}>{item.label}</a>
                ) : (
                  <Link to={item.path || '/'} onClick={(e) => go(e, item)} className={cls} aria-current={isActive ? 'true' : undefined}>
                    {item.label}{bar}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-11 w-11 place-items-center rounded-xl text-mnink hover:bg-white/70 md:hidden">
          <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
            {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div className="border-t border-[#ece6f2] bg-white px-4 pb-4 shadow-lg md:hidden">
          <ul className="grid gap-1 pt-2">
            {items.map((item) => (
              <li key={item.label + item.path}>
                {/^https?:/.test(item.path) ? (
                  <a href={item.path} target="_blank" rel="noopener noreferrer" className="block rounded-xl px-3 py-3 text-lg font-semibold text-mnink hover:bg-mnlav">{item.label}</a>
                ) : (
                  <Link to={item.path || '/'} onClick={(e) => go(e, item)} className="block rounded-xl px-3 py-3 text-lg font-semibold text-mnink hover:bg-mnlav">{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
