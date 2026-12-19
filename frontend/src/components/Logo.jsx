import { Link } from 'react-router-dom';

const Logo = ({ global, light, to = '/' }) => (
  <Link to={to} className={`flex items-center gap-2.5 text-xl font-black tracking-tight ${light ? 'text-white' : 'text-text-primary'}`}>
    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-gradient-to-br from-mnpink to-mnorange text-sm text-white">
      {String(global.name1 || 'MN').slice(0, 3)}
    </span>
    <span className="truncate">{global.name1} {global.name2}</span>
  </Link>
);

export default Logo;
