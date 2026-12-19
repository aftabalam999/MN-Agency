import { Link } from 'react-router-dom';

// Initials of the agency name, e.g. "MN Agency" → "MN".
const initials = (name = '') => (name.trim().split(/\s+/)[0] || 'MN').slice(0, 3).toUpperCase();

const Logo = ({ global, to = '/', small }) => (
  <Link to={to} className="flex min-w-0 items-center gap-2" aria-label={`${global.name} home`}>
    {global.logo ? (
      <img src={global.logo} alt="" className={`${small ? 'h-9 w-9' : 'h-10 w-10'} flex-none rounded-xl object-cover`} />
    ) : (
      <span className={`${small ? 'h-9 w-9' : 'h-10 w-10'} grid flex-none place-items-center rounded-xl bg-gradient-to-br from-mnviolet via-mnpink to-mnorange text-sm font-black text-white shadow-[0_6px_14px_-6px_rgba(155,44,245,.7)]`}>
        {initials(global.name)}
      </span>
    )}
    <span className="hidden truncate bg-gradient-to-r sm:inline from-mnviolet via-mnpink to-mnorange bg-clip-text text-lg font-black uppercase tracking-wide text-transparent sm:text-xl">
      {global.name}
    </span>
  </Link>
);

export default Logo;
