import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useContent, { waLink } from '../hooks/useContent';
import PhoneMockup from '../components/PhoneMockup';
import { SwooshTitle, Swoosh, AgencyButton, Bubbles, Star } from './parts';
import { WhatsAppIcon, MailIcon } from './icons';
import { NumberCards, DownloadRow, AppCards } from './blocks';
import { appList } from './apps';
import { scrollToSection } from './scroll';
import { AppStrip, Join, Services, Steps, Hosts, Testimonials, Faq, Special } from './AgencySections';
import { PostCards } from './blog';
import { postList } from './posts';

const liveTones = ['bg-[#fff9df]', 'bg-[#ffe2f5]', 'bg-[#e3fde1]', 'bg-[#e1fcff]'];
const liveScreens = ['discover', 'live', 'party', 'pk'];
const titleCls = 'text-center text-[34px] leading-tight sm:text-5xl lg:text-6xl';

/* ---------- Top of the page ---------- */

const GiftChip = () => (
  <div className="pointer-events-none absolute -bottom-7 left-2 z-10 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8e3cf0]/90 to-[#f06bc4]/80 py-1 pl-1 pr-3 text-white shadow-lg sm:-left-14" aria-hidden="true">
    <span className="h-8 w-8 rounded-full bg-gradient-to-br from-[#ffd39b] to-[#c2185b] ring-2 ring-white/70" />
    <span className="text-[11px] font-semibold leading-tight">New host<br /><span className="font-normal opacity-90">joined today</span></span>
    <span className="ml-1 bg-gradient-to-b from-[#fff2a8] to-[#ffb300] bg-clip-text text-xl font-black italic text-transparent">x88</span>
  </div>
);

const Hero = ({ c, link }) => {
  const downloads = (c.downloads || []).filter((d) => d?.url);
  return (
    <section id="home" data-nav="home"
      className="relative -mt-16 overflow-hidden bg-[linear-gradient(135deg,#d7b2ff_0%,#ecc3f4_38%,#d9b9ff_70%,#eab0ea_100%)] pt-16 md:-mt-20 md:pt-20">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[440px] w-[440px] rounded-full bg-[#f6b4e6]/50 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[420px] w-[520px] rounded-full bg-[#d4b0ff]/60 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-4 pb-20 pt-8 md:px-[8%] lg:min-h-[calc(100vh-80px)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:pb-24">
        <div className="min-w-0">
          <h1 className="text-[46px] font-black leading-[1.05] tracking-tight sm:text-7xl xl:text-[86px]">
            <span className="block bg-gradient-to-b from-white via-white to-[#d9f6ff] bg-clip-text text-transparent [filter:drop-shadow(0_3px_10px_rgba(110,40,190,.45))]">{c.line1}</span>
            <span className="relative mt-1 inline-block">
              <span className="bg-gradient-to-b from-white via-white to-[#c9f1ff] bg-clip-text text-transparent [filter:drop-shadow(0_3px_10px_rgba(110,40,190,.45))]">{c.line2}</span>
              <Swoosh className="bottom-[2%] left-[86%] h-[0.95em] w-[2.4em]" />
            </span>
          </h1>

          <div className="relative mt-10 max-w-[640px]">
            <AgencyButton to={link} big>{c.buttonText}</AgencyButton>
            <GiftChip />
          </div>

          <p className="mt-12 max-w-[640px] text-lg leading-relaxed text-[#4b4462] md:text-xl">{c.text}</p>

          {downloads.length > 0 && (
            <>
              <p className="mt-8 text-sm text-[#6d6680]">{c.downloadText}</p>
              <div className="mt-3"><DownloadRow items={downloads} /></div>
            </>
          )}
        </div>

        <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[520px]" aria-hidden="true">
          <div className="absolute left-0 top-[13%] w-[40%] opacity-95"><PhoneMockup variant="discover" image={c.phoneLeft} /></div>
          <div className="absolute right-0 top-[13%] w-[40%] opacity-95"><PhoneMockup variant="party" image={c.phoneRight} /></div>
          <div className="absolute left-1/2 top-0 z-10 w-[50%] -translate-x-1/2"><PhoneMockup variant="live" image={c.phoneCenter} /></div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Become an Agency ---------- */

const Agency = ({ c, link, buttonText }) => (
  <section id="agency" data-nav="agency" className="bg-white">
    <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-28">
      <SwooshTitle text={c.title} className={titleCls} />
      <div className="mt-14"><NumberCards items={c.cards} /></div>
      {c.showButton && (
        <div className="mt-12 flex justify-center">
          <AgencyButton to={link}>{buttonText}</AgencyButton>
        </div>
      )}
    </div>
  </section>
);

/* ---------- Our apps ---------- */

const Apps = ({ c }) => {
  const apps = appList(c.items);
  if (!c.showOnHome || !apps.length) return null;
  return (
    <section id="apps" data-nav="agency" className="bg-white">
      <div className="mx-auto max-w-[1240px] px-4 pb-20 md:px-8 md:pb-28">
        <SwooshTitle text={c.title} className={titleCls} />
        {c.text && <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-[#5b5470]">{c.text}</p>}
        <div className="mt-14"><AppCards apps={apps} /></div>
      </div>
    </section>
  );
};

/* ---------- Go Live Streaming & Chat ---------- */

const Live = ({ c }) => (
  <section id="live" data-nav="agency" className="bg-white">
    <div className="mx-auto max-w-[1240px] px-4 pb-24 pt-6 md:px-8 md:pb-28">
      <SwooshTitle text={c.title} className={titleCls} />
      <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-9">
        {(c.cards || []).filter((x) => x?.name).map((card, i) => (
          <div key={i} className={`relative h-[440px] overflow-hidden rounded-3xl p-6 md:h-[540px] ${liveTones[i % liveTones.length]}`}>
            <h3 className="relative z-20 text-xl text-[#4b4462] md:text-[22px]">{card.name}</h3>
            <Bubbles className="left-[12%] top-[22%] h-16 w-12" />
            <Star className="bottom-[12%] right-[10%] z-20 h-12 w-12 md:h-16 md:w-16" />
            <div className={`absolute left-1/2 top-[88px] w-[56%] max-w-[250px] -translate-x-1/2 ${i % 4 === 0 ? '-rotate-6' : ''}`}>
              <PhoneMockup variant={liveScreens[i % 4]} image={card.image} alt={card.name} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Numbers ---------- */

const statTones = [
  { bg: 'bg-[#fff9df]', orb: 'from-[#fff3b0] to-[#f5b800]', base: 'bg-[#f2d24a]' },
  { bg: 'bg-[#ffe2f5]', orb: 'from-[#ffd0ff] to-[#c74ae6]', base: 'bg-[#d56be6]' },
  { bg: 'bg-[#e1fcff]', orb: 'from-[#e3fbff] to-[#4fb6e3]', base: 'bg-[#8cc9dd]' },
];

const Stats = ({ c }) => {
  const items = (c.items || []).filter((s) => s?.value);
  if (!c.show || !items.length) return null;
  return (
    <section id="stats" data-nav="about" className="bg-white">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-4 pb-6 pt-10 md:grid-cols-3 md:gap-9 md:px-8">
        {items.map((s, i) => {
          const t = statTones[i % statTones.length];
          return (
            <div key={i} className={`relative rounded-3xl p-6 pt-16 ${t.bg}`}>
              <span className="absolute -top-10 left-6 h-24 w-28" aria-hidden="true">
                <span className={`absolute bottom-0 left-0 h-5 w-28 rounded-[50%] ${t.base}`} />
                <span className={`absolute bottom-2 left-4 h-20 w-20 rounded-full bg-gradient-to-br ${t.orb} shadow-[inset_-6px_-8px_14px_rgba(0,0,0,.12)]`} />
              </span>
              <div className="text-3xl text-mnink">{s.value}</div>
              <div className="mt-1 text-lg text-[#4b4462]">{s.label}</div>
              {s.text && <p className="mt-4 leading-relaxed text-[#4b4462] md:text-lg">{s.text}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* ---------- About us ---------- */

const Skyline = () => (
  <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="City skyline">
    <defs>
      <linearGradient id="mn-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c7a8ff" />
        <stop offset=".6" stopColor="#f3b6e3" />
        <stop offset="1" stopColor="#ffd6a8" />
      </linearGradient>
      <linearGradient id="mn-bld" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4b2a7a" />
        <stop offset="1" stopColor="#2c1748" />
      </linearGradient>
    </defs>
    <rect width="800" height="320" fill="url(#mn-sky)" />
    <circle cx="640" cy="90" r="38" fill="#fff3d6" opacity=".8" />
    {[
      [20, 150, 70], [95, 90, 60], [160, 180, 80], [245, 60, 70], [320, 130, 90],
      [415, 40, 75], [495, 110, 85], [585, 75, 70], [660, 150, 60], [725, 100, 75],
    ].map(([x, y, w], i) => (
      <g key={i}>
        <rect x={x} y={y} width={w} height={320 - y} fill="url(#mn-bld)" opacity={i % 2 ? 0.92 : 1} />
        {Array.from({ length: Math.floor((300 - y) / 26) }).map((_, r) =>
          [0, 1, 2].map((col) => (
            <rect key={`${r}-${col}`} x={x + 10 + col * ((w - 20) / 3)} y={y + 14 + r * 26} width={(w - 20) / 3 - 8} height="10"
              fill="#ffd98a" opacity={(r + col + i) % 3 ? 0.18 : 0.75} />
          )),
        )}
      </g>
    ))}
  </svg>
);

const About = ({ c, global }) => {
  const map = c.showMap && global.address
    ? `https://maps.google.com/maps?q=${encodeURIComponent(global.address)}&z=14&output=embed`
    : null;
  return (
    <section id="about" data-nav="about" className="bg-white">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-28">
        <SwooshTitle text={c.title} className={titleCls} />
        <p className="mx-auto mt-12 text-lg leading-relaxed text-[#4b4462] md:text-xl">{c.text}</p>
        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-stretch">
          <div className={`h-56 overflow-hidden rounded-[28px] md:h-72 ${map ? 'md:flex-[3]' : 'md:flex-1'}`}>
            {c.image ? <img src={c.image} alt="" className="h-full w-full object-cover" loading="lazy" /> : <Skyline />}
          </div>
          {map && (
            <div className="h-56 overflow-hidden rounded-[28px] md:h-72 md:flex-[2]">
              <iframe title={`Map: ${global.address}`} src={map} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

/* ---------- Contact us ---------- */

const tileIcons = [
  'M4 5h16v10H8l-4 4V5zm4 4h8M8 12h5',
  'M3 12l4-4 4 2 3-3 4 2 3 3-4 4-3-1-2 2-3-1-2 2-3-3 2-2-2-1z',
  'M7 3h8l4 4v14H7V3zm8 0v4h4M10 12h6M10 16h6',
  'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5m-2-5c1-.6 2.4-1 4-1 3 0 6 2 6 5',
];
const tileTones = ['from-[#b07cff] to-[#ff8fcf]', 'from-[#ff9ac9] to-[#ffc38a]', 'from-[#8fd3ff] to-[#b07cff]', 'from-[#ffc38a] to-[#ff7eb6]'];
const corners = ['rounded-tl-[32px]', 'rounded-tr-[32px]', 'rounded-bl-[32px]', 'rounded-br-[32px]'];

const Collage = ({ photos, initials }) => (
  <div className="relative grid grid-cols-2 gap-4 md:gap-6">
    {[0, 1, 2, 3].map((i) => {
      const src = photos[i]?.image;
      return (
        <div key={i} className={`aspect-[2/1] overflow-hidden ${corners[i]}`}>
          {src ? (
            <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <div className={`grid h-full w-full place-items-center bg-gradient-to-br ${tileTones[i]}`}>
              <svg className="h-14 w-14 text-white/90 md:h-20 md:w-20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                <path d={tileIcons[i]} />
              </svg>
            </div>
          )}
        </div>
      );
    })}
    <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 rotate-45 place-items-center rounded-2xl border-[8px] border-[#efdcfd] bg-gradient-to-br from-mnviolet via-mnpink to-mnorange md:h-32 md:w-32 md:border-[12px]" aria-hidden="true">
      <span className="-rotate-45 text-xl font-black text-white md:text-2xl">{initials}</span>
    </div>
  </div>
);

const contactBtn = 'flex min-h-[76px] w-full max-w-[400px] flex-col items-center justify-center rounded-2xl border-2 border-mnink bg-white px-6 py-2 text-mnink shadow-sm transition hover:-translate-y-0.5 hover:shadow-md';

const Contact = ({ c, global }) => {
  const wa = waLink(global.whatsapp, `Hi ${global.owner}, I want to know more about ${global.name}.`);
  const initials = (String(global.name).trim().split(/\s+/)[0] || 'MN').slice(0, 3).toUpperCase();
  return (
    <section id="contact" data-nav="contact" className="relative overflow-hidden bg-[linear-gradient(135deg,#f7eeff_0%,#f2dcfb_45%,#dfc0ff_100%)]">
      <div className="pointer-events-none absolute -right-20 top-1/2 h-[420px] w-[420px] rounded-full bg-[#c58cf0]/40 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-28">
        <SwooshTitle text={c.title} className={titleCls} />
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-[#5b5470]">{c.text}</p>
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <Collage photos={c.photos || []} initials={initials} />
          <div className="grid justify-items-center gap-7">
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={contactBtn}>
                <span className="flex items-center gap-3 text-2xl font-bold">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25d366] text-white"><WhatsAppIcon className="h-6 w-6" /></span>
                  {c.whatsappText}
                </span>
              </a>
            )}
            {global.email && (
              <a href={`mailto:${global.email}`} className={contactBtn}>
                <span className="flex items-center gap-3 text-2xl font-bold"><MailIcon className="h-8 w-8" />{c.mailText}</span>
                <span className="break-all text-base">{global.email}</span>
              </a>
            )}
            {!wa && !global.email && <p className="text-center text-lg text-[#5b5470]">Contact details coming soon.</p>}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Blog ---------- */

const BlogSection = ({ c }) => {
  const posts = postList(c.posts).slice(0, 3);
  if (!c.showOnHome || !posts.length) return null;
  return (
    <section id="blog" data-nav="about" className="bg-white">
      <div className="mx-auto max-w-[1240px] px-4 pb-20 md:px-8 md:pb-28">
        <SwooshTitle text={c.title} className={titleCls} />
        {c.text && <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-[#5b5470]">{c.text}</p>}
        <div className="mt-14"><PostCards posts={posts} /></div>
        <div className="mt-10 text-center"><Link to="/blog" className="font-bold text-mnviolet hover:underline">See all posts →</Link></div>
      </div>
    </section>
  );
};

/* ---------- The page ---------- */

const Home = () => {
  const { hash } = useLocation();
  const { content: hero, global } = useContent('hero');
  const { content: agency } = useContent('agency');
  const { content: live } = useContent('live');
  const { content: apps } = useContent('apps');
  const { content: stats } = useContent('stats');
  const { content: about } = useContent('about');
  const { content: contact } = useContent('contact');
  const { content: join } = useContent('join');
  const { content: services } = useContent('services');
  const { content: steps } = useContent('steps');
  const { content: hosts } = useContent('hosts');
  const { content: testimonials } = useContent('testimonials');
  const { content: faq } = useContent('faq');
  const { content: special } = useContent('special');
  const { content: blog } = useContent('blog');

  // Opening /#about (or clicking a menu link from another page) jumps there.
  useEffect(() => {
    const id = hash.replace('#', '');
    if (!id) { window.scrollTo(0, 0); return undefined; }
    const t = setTimeout(() => scrollToSection(id, false), 30);
    return () => clearTimeout(t);
  }, [hash]);

  const link = hero.buttonLink || waLink(global.whatsapp, `Hi ${global.owner}, I want to join ${global.name}.`) || '/#contact';

  return (
    <>
      <Hero c={hero} link={link} />
      {apps.showStrip && <AppStrip apps={appList(apps.items)} label={apps.stripLabel} />}
      <Agency c={agency} link={link} buttonText={hero.buttonText} />
      <Join c={join} link={link} />
      <Services c={services} />
      <Apps c={apps} />
      <Special c={special} owner={global.owner} />
      <Steps c={steps} />
      <Live c={live} />
      <Hosts c={hosts} />
      <Stats c={stats} />
      <Testimonials c={testimonials} />
      <BlogSection c={blog} />
      <About c={about} global={global} />
      <Faq c={faq} />
      <Contact c={contact} global={global} />
    </>
  );
};

export default Home;
