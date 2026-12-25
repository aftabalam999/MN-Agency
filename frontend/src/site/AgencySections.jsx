import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SwooshTitle, AgencyButton } from './parts';
import { AppLogo } from './blocks';

// Extra home page parts that a talent / social media agency site needs:
// apps strip, hosts vs agents, services, how it works, top hosts,
// testimonials and questions.

const titleCls = 'text-center text-[34px] leading-tight sm:text-5xl lg:text-6xl';

const Wrap = ({ id, nav, className = 'bg-white', children }) => (
  <section id={id} data-nav={nav} className={className}>
    <div className="mx-auto max-w-[1240px] px-4 pb-20 md:px-8 md:pb-28">{children}</div>
  </section>
);

const Intro = ({ title, text }) => (
  <>
    <SwooshTitle text={title} className={titleCls} />
    {text && <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-[#5b5470]">{text}</p>}
  </>
);

const iconPaths = {
  mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8',
  training: 'M2 9l10-5 10 5-10 5L2 9zm4 2v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v5',
  growth: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  wallet: 'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zm0 0V6a2 2 0 0 1 2-2h11M16 13h2',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M10 17h4',
  support: 'M4 14a8 8 0 0 1 16 0M4 14v4h3v-5H4zm16 0v4h-3v-5h3zM17 18c0 2-2 3-5 3',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
};
const iconOrder = ['mic', 'training', 'growth', 'wallet', 'trophy', 'support'];
const iconTones = [
  'from-[#9b2cf5] to-[#ff4fa3]', 'from-[#ff4fa3] to-[#ffa53b]', 'from-[#38bdf8] to-[#9b2cf5]',
  'from-[#22c55e] to-[#38bdf8]', 'from-[#ffa53b] to-[#ff4fa3]', 'from-[#9b2cf5] to-[#38bdf8]',
];

const Icon = ({ name, className = 'h-7 w-7' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d={iconPaths[name] || iconPaths.star} />
  </svg>
);

const Check = () => (
  <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-white text-mnviolet shadow-sm" aria-hidden="true">
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg>
  </span>
);

/* ---------- Apps we work with (under the top of the page) ---------- */

export const AppStrip = ({ apps, label }) => {
  if (!apps.length) return null;
  return (
    <div className="border-b border-[#efe7f6] bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 py-6 md:px-8">
        <span className="text-sm font-semibold uppercase tracking-wider text-[#8a829b]">{label}</span>
        {apps.map((a) => (
          <Link key={a.slug} to={`/apps/${a.slug}`} className="flex items-center gap-2.5 rounded-full bg-[#f6efff] py-1.5 pl-1.5 pr-4 font-bold text-mnink transition hover:bg-[#ecdfff]">
            <AppLogo app={a} className="h-8 w-8 rounded-full text-sm" />
            {a.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

/* ---------- Hosts and agents ---------- */

const PathCard = ({ tone, badge, title, text, points = [], buttonText, link }) => (
  <div className={`flex flex-col rounded-[32px] p-7 md:p-9 ${tone}`}>
    <span className="w-fit rounded-full bg-white/80 px-3 py-1 text-sm font-bold text-mnviolet">{badge}</span>
    <h3 className="mt-4 text-3xl font-black text-mnink md:text-4xl">{title}</h3>
    {text && <p className="mt-3 text-lg leading-relaxed text-[#4b4462]">{text}</p>}
    <ul className="mt-6 grid flex-grow content-start gap-3">
      {points.filter((p) => p?.text).map((p, i) => (
        <li key={i} className="flex gap-3 text-[#3f3657] md:text-lg"><Check />{p.text}</li>
      ))}
    </ul>
    {buttonText && <div className="mt-8"><AgencyButton to={link}>{buttonText}</AgencyButton></div>}
  </div>
);

export const Join = ({ c, link }) => {
  if (!c.show) return null;
  return (
    <Wrap id="join" nav="agency">
      <Intro title={c.title} text={c.text} />
      <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-9">
        <PathCard tone="bg-[linear-gradient(160deg,#ffe2f5,#f3e6ff)]" badge={c.hostBadge} title={c.hostTitle} text={c.hostText}
          points={c.hostPoints} buttonText={c.hostButton} link={c.hostLink || link} />
        <PathCard tone="bg-[linear-gradient(160deg,#e1fcff,#efe6ff)]" badge={c.agentBadge} title={c.agentTitle} text={c.agentText}
          points={c.agentPoints} buttonText={c.agentButton} link={c.agentLink || link} />
      </div>
    </Wrap>
  );
};

/* ---------- Services ---------- */

export const Services = ({ c }) => {
  const items = (c.items || []).filter((s) => s?.title);
  if (!c.show || !items.length) return null;
  return (
    <Wrap id="services" nav="agency">
      <Intro title={c.title} text={c.text} />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
        {items.map((s, i) => {
          const icon = iconPaths[String(s.icon || '').trim().toLowerCase()] ? String(s.icon).trim().toLowerCase() : iconOrder[i % iconOrder.length];
          return (
            <div key={i} className="rounded-3xl bg-white p-6 shadow-[0_10px_40px_-18px_rgba(90,40,160,.35)] ring-1 ring-[#efe7f6] transition hover:-translate-y-1 md:p-7">
              <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-white ${iconTones[i % iconTones.length]}`}>
                <Icon name={icon} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-mnink md:text-[22px]">{s.title}</h3>
              {s.text && <p className="mt-2 leading-relaxed text-[#4b4462] md:text-lg">{s.text}</p>}
            </div>
          );
        })}
      </div>
    </Wrap>
  );
};

/* ---------- How it works ---------- */

export const Steps = ({ c }) => {
  const items = (c.items || []).filter((s) => s?.title);
  if (!c.show || !items.length) return null;
  return (
    <Wrap id="how" nav="agency">
      <Intro title={c.title} text={c.text} />
      <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
        <span className="absolute left-[12%] right-[12%] top-8 hidden border-t-[3px] border-dashed border-[#e2cffb] md:block" aria-hidden="true" />
        {items.map((s, i) => (
          <li key={i} className="relative text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-mnviolet via-mnpink to-mnorange text-2xl font-black text-white shadow-[0_10px_24px_-10px_rgba(155,44,245,.7)] ring-8 ring-white">
              {i + 1}
            </span>
            <h3 className="mt-5 text-xl font-bold text-mnink">{s.title}</h3>
            {s.text && <p className="mx-auto mt-2 max-w-[260px] leading-relaxed text-[#4b4462]">{s.text}</p>}
          </li>
        ))}
      </ol>
    </Wrap>
  );
};

/* ---------- Top hosts ---------- */

const hostTones = ['from-[#c58cff] to-[#ff8fcf]', 'from-[#ff9ac9] to-[#ffc38a]', 'from-[#8fd3ff] to-[#b07cff]', 'from-[#ffc38a] to-[#ff7eb6]'];

export const Hosts = ({ c }) => {
  const items = (c.items || []).filter((h) => h?.name);
  if (!c.show || !items.length) return null;
  return (
    <Wrap id="hosts" nav="about">
      <Intro title={c.title} text={c.text} />
      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-7">
        {items.map((h, i) => (
          <div key={i} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-[#efe7f6]">
            <div className="relative aspect-[4/5] overflow-hidden">
              {h.photo ? (
                <img src={h.photo} alt={h.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              ) : (
                <div className={`grid h-full w-full place-items-center bg-gradient-to-br text-6xl font-black text-white ${hostTones[i % hostTones.length]}`}>
                  {String(h.name).charAt(0).toUpperCase()}
                </div>
              )}
              {h.tag && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-mnviolet">{h.tag}</span>}
            </div>
            <div className="p-4">
              <div className="truncate text-lg font-bold text-mnink">{h.name}</div>
              {h.app && <div className="truncate text-sm text-[#6d6680]">{h.app}</div>}
            </div>
          </div>
        ))}
      </div>
    </Wrap>
  );
};

/* ---------- Testimonials ---------- */

export const Testimonials = ({ c }) => {
  const items = (c.items || []).filter((t) => t?.quote && t?.name);
  if (!c.show || !items.length) return null;
  return (
    <Wrap id="reviews" nav="about">
      <Intro title={c.title} text={c.text} />
      <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
        {items.map((t, i) => (
          <figure key={i} className="flex flex-col rounded-3xl bg-[linear-gradient(160deg,#f8f1ff,#fff)] p-7 ring-1 ring-[#efe7f6]">
            <span className="text-6xl font-black leading-none text-[#d9c2ff]" aria-hidden="true">“</span>
            <blockquote className="mt-2 flex-grow text-lg leading-relaxed text-[#3f3657]">{t.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              {t.photo ? (
                <img src={t.photo} alt="" className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-mnviolet to-mnpink font-black text-white">{String(t.name).charAt(0)}</span>
              )}
              <span>
                <span className="block font-bold text-mnink">{t.name}</span>
                {t.role && <span className="block text-sm text-[#6d6680]">{t.role}</span>}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Wrap>
  );
};

/* ---------- Questions ---------- */

export const Faq = ({ c }) => {
  const items = (c.items || []).filter((f) => f?.q);
  const [open, setOpen] = useState(0);
  if (!c.show || !items.length) return null;
  return (
    <Wrap id="faq" nav="about">
      <Intro title={c.title} text={c.text} />
      <div className="mx-auto mt-14 grid max-w-3xl gap-4">
        {items.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className={`rounded-2xl ring-1 transition ${isOpen ? 'bg-[#f8f1ff] ring-[#e2cffb]' : 'bg-white ring-[#efe7f6]'}`}>
              <h3>
                <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                  className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 text-left text-lg font-bold text-mnink md:px-6">
                  {f.q}
                  <span className={`grid h-8 w-8 flex-none place-items-center rounded-full bg-white text-xl text-mnviolet shadow-sm transition ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                </button>
              </h3>
              {isOpen && f.a && <p className="px-5 pb-5 leading-relaxed text-[#4b4462] md:px-6 md:text-lg">{f.a}</p>}
            </div>
          );
        })}
      </div>
    </Wrap>
  );
};

/* ---------- What makes us special ---------- */

const specialTones = ['bg-[linear-gradient(160deg,#fff4d6,#ffe2f5)]', 'bg-[linear-gradient(160deg,#e1fcff,#efe6ff)]', 'bg-[linear-gradient(160deg,#e3fde1,#e1fcff)]'];

export const Special = ({ c, owner }) => {
  const items = (c.items || []).filter((s) => s?.title);
  if (!c.show || !items.length) return null;
  return (
    <Wrap id="special" nav="agency">
      <Intro title={c.title} text={c.text} />
      <div className={`mt-14 grid gap-6 md:gap-9 ${items.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {items.map((s, i) => {
          const icon = iconPaths[String(s.icon || '').trim().toLowerCase()] ? String(s.icon).trim().toLowerCase() : iconOrder[(i + 4) % iconOrder.length];
          return (
            <div key={i} className={`relative overflow-hidden rounded-[32px] p-7 md:p-10 ${specialTones[i % specialTones.length]}`}>
              <span className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${iconTones[i % iconTones.length]}`}>
                <Icon name={icon} className="h-8 w-8" />
              </span>
              <h3 className="mt-6 text-3xl font-black text-mnink md:text-4xl">{s.title}</h3>
              {s.text && <p className="mt-4 text-lg leading-relaxed text-[#3f3657] md:text-xl">{s.text}</p>}
              {i === 0 && owner && <p className="mt-5 font-bold text-mnviolet">— {owner}, owner of MN Agency</p>}
            </div>
          );
        })}
      </div>
    </Wrap>
  );
};
