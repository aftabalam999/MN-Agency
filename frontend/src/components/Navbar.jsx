import { Link, NavLink } from 'react-router-dom';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Hosts', path: '/hosts' },
  { name: 'Services', path: '/services' },
  { name: 'Recharge', path: '/recharge' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold text-primary tracking-tight">MN Agency</Link>
        <div className="hidden lg:flex gap-8 items-center">
          {navItems.map((item) => (
            <NavLink 
              key={item.name} 
              to={item.path}
              className={({isActive}) => `text-sm font-semibold transition-colors decoration-2 underline-offset-8 ${isActive ? 'text-primary underline' : 'text-text-secondary hover:text-text-primary'}`}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
