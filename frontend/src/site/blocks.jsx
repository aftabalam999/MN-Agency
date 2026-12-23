import { Link } from 'react-router-dom';
import { AppleIcon, PlayIcon, AndroidIcon } from './icons';

// Pieces shared by the home page, the app pages and custom pages.

export const SectionWrap = ({ id, nav, className = 'bg-white', inner = 'py-20 md:py-28', children }) => (
  <section id={id} data-nav={nav} className={className}>
    <div className={`mx-auto max-w-[1240px] px-4 md:px-8 ${inner}`}>{children}</div>
  </section>
);

const cardTones = [
  { bg: 'bg-[#fff9df]', num: 'text-[#f9e7a1]' },
  { bg: 'bg-[#e1fcff]', num: 'text-[#b5eef8]' },
  { bg: 'bg-[#ffe2f5]', num: 'text-[#ffc1ea]' },
  { bg: 'bg-[#e3fde1]', num: 'text-[#b9f2b3]' },
];

// Pastel cards with a big faded number in the corner ("1. Fixed salary …").
export const NumberCards = ({ items = [], titleKey = 'title', textKey = 'text', cols = 'md:grid-cols-2' }) => (
  <div className={`grid gap-6 md:gap-9 ${cols}`}>
    {items.filter((x) => x?.[titleKey]).map((card, i) => {
      const tone = cardTones[i % cardTones.length];
      return (
        <div key={i} className={`relative min-h-[170px] overflow-hidden rounded-3xl p-6 md:min-h-[180px] md:p-7 ${tone.bg}`}>
          <h3 className="relative z-10 text-xl font-semibold text-mnink md:text-[22px]">{i + 1}. {card[titleKey]}</h3>
          {card[textKey] && <p className="relative z-10 mt-3 max-w-[82%] leading-relaxed text-[#4b4462] md:text-lg">{card[textKey]}</p>}
          <span className={`absolute -bottom-6 right-1 select-none text-[92px] font-black italic leading-none ${tone.num}`} aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
        </div>
      );
    })}
  </div>
);

const storeLook = {
  apple: { icon: <AppleIcon className="h-7 w-7" />, small: 'Download on the' },
  google: { icon: <PlayIcon className="h-7 w-7" />, small: 'GET IT ON' },
};

export const DownloadButton = ({ d }) => {
  const type = String(d.type || '').trim().toLowerCase();
  const look = storeLook[type];
  if (look) {
    return (
      <a href={d.url} target="_blank" rel="noopener noreferrer"
        className="inline-flex min-h-[52px] items-center gap-2.5 rounded-xl bg-white px-4 text-mnink shadow-sm transition hover:-translate-y-0.5">
        {look.icon}
        <span className="leading-tight"><span className="block text-[10px]">{look.small}</span><span className="block text-base font-semibold">{d.label}</span></span>
      </a>
    );
  }
  return (
    <a href={d.url} target="_blank" rel="noopener noreferrer"
      className="inline-flex min-h-[52px] items-center gap-2.5 rounded-xl border-2 border-white/90 bg-white/30 px-4 font-semibold text-mnink transition hover:bg-white/60">
      <span className="grid h-7 w-7 place-items-center rounded-md bg-[#2bc4a0] text-white"><AndroidIcon className="h-5 w-5" /></span>
      {d.label}
    </a>
  );
};

export const DownloadRow = ({ items = [] }) => {
  const list = items.filter((d) => d?.url);
  if (!list.length) return null;
  return <div className="flex flex-wrap gap-4">{list.map((d) => <DownloadButton key={d.label + d.url} d={d} />)}</div>;
};

// App logo, or its first letter on a gradient tile.
export const AppLogo = ({ app, className = 'h-16 w-16 text-2xl' }) =>
  app.logo ? (
    <img src={app.logo} alt="" className={`flex-none rounded-2xl bg-white object-cover shadow-sm ${className}`} />
  ) : (
    <span className={`grid flex-none place-items-center rounded-2xl bg-gradient-to-br from-mnviolet via-mnpink to-mnorange font-black text-white shadow-sm ${className}`}>
      {String(app.name || '?').trim().charAt(0).toUpperCase()}
    </span>
  );

const appTones = ['bg-[#ffe2f5]', 'bg-[#e1fcff]', 'bg-[#fff9df]', 'bg-[#e3fde1]', 'bg-[#efe4ff]'];

// Cards that link to each app's page.
export const AppCards = ({ apps = [] }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
    {apps.map((app, i) => (
      <Link key={app.slug} to={`/apps/${app.slug}`}
        className={`group flex flex-col rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(155,44,245,.45)] md:p-7 ${appTones[i % appTones.length]}`}>
        <div className="flex items-center gap-4">
          <AppLogo app={app} />
          <div className="min-w-0">
            <h3 className="truncate text-2xl font-bold text-mnink">{app.name}</h3>
            {app.agencyId && <p className="text-sm text-[#6d6680]">Agency ID: {app.agencyId}</p>}
          </div>
        </div>
        {app.tagline && <p className="mt-4 flex-grow leading-relaxed text-[#4b4462] md:text-lg">{app.tagline}</p>}
        <span className="mt-5 font-bold text-mnviolet group-hover:underline">Join {app.name} with us →</span>
      </Link>
    ))}
  </div>
);

// Text where a blank line starts a new paragraph and "- " starts a bullet.
export const RichText = ({ text = '' }) => (
  <div className="grid gap-4">
    {String(text).split(/\n\s*\n/).map((block, i) => {
      const lines = block.split('\n').filter((l) => l.trim());
      if (lines.length && lines.every((l) => l.trim().startsWith('- '))) {
        return (
          <ul key={i} className="grid list-disc gap-2 pl-6">
            {lines.map((l, j) => <li key={j}>{l.trim().slice(2)}</li>)}
          </ul>
        );
      }
      return (
        <div key={i} className="grid gap-2">
          {lines.map((l, j) => (l.trim().startsWith('- ')
            ? <p key={j} className="pl-4">• {l.trim().slice(2)}</p>
            : <p key={j}>{l}</p>))}
        </div>
      );
    })}
  </div>
);

// Soft lavender top band used by inner pages.
export const PageTop = ({ children }) => (
  <section className="relative overflow-hidden bg-[linear-gradient(135deg,#d7b2ff_0%,#ecc3f4_40%,#d9b9ff_75%,#eab0ea_100%)]">
    <div className="pointer-events-none absolute -left-32 top-10 h-[360px] w-[360px] rounded-full bg-[#f6b4e6]/50 blur-3xl" aria-hidden="true" />
    <div className="relative mx-auto max-w-[1240px] px-4 py-16 md:px-8 md:py-20">{children}</div>
  </section>
);
