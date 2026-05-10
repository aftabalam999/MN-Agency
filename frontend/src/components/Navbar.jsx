import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Button from './Button';
import useSettings from '../hooks/useSettings';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Hosts', path: '/hosts' },
  { name: 'Services', path: '/services' },
  { name: 'Recharge', path: '/recharge' },
  { name: 'About', path: '/about' },
  { name: 'Meetup', path: '/meetup' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { settings } = useSettings();
  const name1 = settings.global?.name1 || "MN";
  const name2 = settings.global?.name2 || "Agency";

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <nav className="sticky top-0 z-[100] bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="text-3xl font-black text-primary tracking-tighter z-[110]">
          {name1}<span className="text-text-primary">{name2}</span>.
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-10 items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => `text-sm font-bold transition-all ${isActive ? 'text-primary' : 'text-text-secondary hover:text-text-primary hover:scale-105'}`}
            >
              {item.name}
            </NavLink>
          ))}
          <div className="h-6 w-[1px] bg-gray-200 mx-2" />
          <Link to="/admin/login" className="text-sm font-bold text-text-primary hover:text-primary transition-colors">Sign In</Link>
          <Link to="/contact">
            <Button className="h-12 px-8">Join Now</Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-text-primary hover:text-primary transition-colors z-[110]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-[105] lg:hidden transition-all duration-500 ease-in-out ${isOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-full'}`}>
        <div className="flex flex-col h-full pt-32 pb-10 px-8">
          <div className="flex flex-col gap-6 text-center bg-white rounded-2xl p-4">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => `text-3xl font-black transition-all ${isActive ? 'text-primary' : 'text-text-primary hover:text-primary'}`}
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-6 bg-white rounded-2xl">
            <div className="h-[1px] w-full bg-gray-100" />
            <Link
              to="/admin/login"
              className="text-xl font-bold text-center text-text-primary hover:text-primary transition-colors"
            >
              Sign In to Admin
            </Link>
            <Link to="/contact">
              <Button className="w-full h-16 text-xl">Join Now</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
