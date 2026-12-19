import { useState } from 'react';
import { Link } from 'react-router-dom';
import useSettings from '../hooks/useSettings';
import PageSkeleton from '../components/PageSkeleton';
import PhoneMockup from '../components/PhoneMockup';

// Default content. The hero and benefits text can be changed from
// Admin → Settings (Hero Section, Benefits); the WhatsApp number and
// email come from Admin → Settings → Global.
const defaultContent = {
  owner: 'Akram',
  hero: {
    pill: 'Live-streaming host agency',
    title: 'Become a live host with MN Agency',
    subtitle:
      'We help new and experienced hosts start streaming, reach their targets and get paid on time. Agents who build their own team earn commission on everything their hosts and sub-agents bring in.',
    ctaText: 'Join MN Agency',
  },
  benefits: {
    title: 'Why hosts join MN Agency',
    items: [
      { title: 'Fixed salary packages', desc: 'Top hosts can qualify for a fixed monthly salary on top of their gifts and rewards.' },
      { title: 'Withdraw by yourself', desc: 'Cash out your earnings through your local bank, e-wallet or other supported payment methods.' },
      { title: 'Lots of rewards', desc: 'Free target rewards, events and bonuses make it easier to earn more every week.' },
      { title: 'High agent commission', desc: 'Agents earn commission on the total income of the hosts and sub-agents in their team.' },
    ],
  },
};

const benefitStyles = [
  { bg: 'bg-[#ffe2f2]', icon: (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true"><rect x="4" y="12" width="40" height="26" rx="6" fill="#ff2d87" /><circle cx="24" cy="25" r="7" fill="#fff" /><path d="M24 21v8M21.5 23h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" stroke="#ff2d87" strokeWidth="1.6" fill="none" /></svg>
  ) },
  { bg: 'bg-[#fff4dc]', icon: (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true"><rect x="5" y="11" width="38" height="28" rx="6" fill="#ff8a1f" /><rect x="28" y="20" width="15" height="10" rx="4" fill="#fff" /><circle cx="34" cy="25" r="2.2" fill="#ff8a1f" /></svg>
  ) },
  { bg: 'bg-[#e2fff0]', icon: (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true"><rect x="7" y="20" width="34" height="22" rx="4" fill="#12b886" /><rect x="5" y="14" width="38" height="9" rx="3" fill="#0ca678" /><rect x="21" y="14" width="6" height="28" fill="#fff" /><path d="M24 14c-3-7-11-7-10-2 1 3 7 2 10 2 3 0 9 1 10-2 1-5-7-5-10 2z" fill="#0ca678" /></svg>
  ) },
  { bg: 'bg-[#e2f4ff]', icon: (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true"><rect x="6" y="28" width="8" height="14" rx="2" fill="#228be6" /><rect x="20" y="19" width="8" height="23" rx="2" fill="#228be6" /><rect x="34" y="9" width="8" height="33" rx="2" fill="#228be6" /><path d="M8 22l13-9 8 5 13-11" stroke="#1971c2" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
  ) },
];

const formats = [
  { key: 'live', name: 'Live Stream', text: 'Go live on your own. Chat with fans, sing, talk or share your day, and receive gifts that turn into earnings.' },
  { key: 'party', name: 'Party Room', text: 'Host a voice and video room with up to nine guests. Great for music nights, games and making new friends.' },
  { key: 'pk', name: 'PK Show', text: 'Challenge another host to a timed gift battle. Fans cheer with gifts and the winner gets bonus rewards.' },
];

const steps = [
  { title: 'Apply', text: 'Fill in the contact form or message us on WhatsApp with your name and app ID.' },
  { title: 'Get set up', text: "Akram's team adds you to MN Agency, explains the targets and gives you streaming tips." },
  { title: 'Go live and earn', text: 'Stream on your own schedule, hit your targets and withdraw your earnings.' },
];

const gradientBtn =
  'inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-mnpink to-mnorange px-7 font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,45,135,0.7)] transition hover:opacity-95 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-mnorange';
const ghostBtn =
  'inline-flex min-h-[52px] items-center justify-center rounded-2xl border-2 border-[#eadff0] bg-white px-7 font-bold text-text-primary transition hover:border-mnpink focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-mnorange';

// Keep only non-empty values so blank admin fields fall back to the defaults.
const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj?.[k]).map((k) => [k, obj[k]]));

const Home = () => {
  const { settings, loading } = useSettings();
  const [tab, setTab] = useState(0);

  if (loading) return <PageSkeleton />;

  const hero = { ...defaultContent.hero, ...pick(settings.hero, ['pill', 'title', 'subtitle', 'ctaText']) };
  const savedItems = (settings.benefits?.items || []).filter((b) => b?.title);
  const benefits = {
    title: settings.benefits?.title || defaultContent.benefits.title,
    items: savedItems.length === 4 ? savedItems : defaultContent.benefits.items,
  };
  const phone = (settings.global?.whatsapp || '').replace(/\D/g, '');
  const email = settings.global?.email || '';
  const waLink = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${defaultContent.owner}, I want to join MN Agency.`)}`
    : null;

  const onTabKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (tab + (e.key === 'ArrowRight' ? 1 : formats.length - 1)) % formats.length;
    setTab(next);
    document.getElementById(`format-${formats[next].key}`)?.focus();
  };

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      {/* Hero */}
      <section className="relative bg-mnblush bg-[radial-gradient(60%_80%_at_85%_30%,rgba(255,138,31,0.33),transparent_70%),radial-gradient(50%_70%_at_10%_90%,rgba(255,45,135,0.27),transparent_70%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="min-w-0">
            <div className="mb-6 inline-flex rounded-full bg-white/70 px-4 py-1.5 text-sm font-bold text-mnpink">{hero.pill}</div>
            <h1
              className="text-4xl font-black leading-[1.05] tracking-tight text-text-primary md:text-6xl"
              dangerouslySetInnerHTML={{ __html: hero.title }}
            />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">{hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className={gradientBtn}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 17l2 2a2 2 0 0 0 3-3" /><path d="M14 14l2.5 2.5a2 2 0 0 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a2 2 0 0 1-3-3l2.8-2.8a5 5 0 0 1 6.4-.6l.5.3" /><path d="M21 3l1 11h-2M3 3L2 14l6.5 6.5a2 2 0 0 0 3-3M3 4h8" /></svg>
                {hero.ctaText}
              </Link>
              {waLink && (
                <a href={waLink} target="_blank" rel="noopener noreferrer" className={ghostBtn}>Chat on WhatsApp</a>
              )}
            </div>
            <div className="mt-8 flex items-center gap-3 text-text-secondary">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-mnplum font-bold text-white">{defaultContent.owner[0]}</span>
              <div>
                Owned and managed by <strong className="text-text-primary">{defaultContent.owner}</strong>
                <br />Replies personally to every new host
              </div>
            </div>
          </div>

          <div className="relative flex justify-center py-2" aria-label="Phone showing a live stream">
            <PhoneMockup variant="party" className="!absolute left-0 top-1/2 hidden w-[210px] -translate-y-1/2 -rotate-[8deg] opacity-70 xl:block" />
            <PhoneMockup variant="pk" className="!absolute right-0 top-1/2 hidden w-[210px] -translate-y-1/2 rotate-[8deg] opacity-70 xl:block" />
            <PhoneMockup variant="live" className="z-10 w-[min(290px,78vw)]" />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <h2
            className="text-3xl font-black leading-tight tracking-tight text-text-primary md:text-5xl"
            dangerouslySetInnerHTML={{ __html: benefits.title }}
          />
          <p className="mt-3 max-w-2xl text-lg text-text-secondary">Everything you need to turn your live streams into a steady income.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.items.map((b, i) => (
              <div key={i} className={`rounded-3xl p-6 ${benefitStyles[i % 4].bg}`}>
                {benefitStyles[i % 4].icon}
                <h3 className="mb-2 mt-4 text-xl font-black text-text-primary">{b.title}</h3>
                <p className="text-text-secondary">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discover */}
      <section className="bg-mnplum text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-2">
          <div className="min-w-0">
            <h2 className="text-3xl font-black leading-tight tracking-tight md:text-5xl">Discover what you can host</h2>
            <p className="mt-3 max-w-xl text-lg text-[#e9d6f0]">Pick the format that suits you. Many of our hosts mix all three in one week.</p>
            <div role="tablist" aria-label="Streaming formats" className="mb-5 mt-7 flex flex-wrap gap-2.5" onKeyDown={onTabKey}>
              {formats.map((f, i) => (
                <button
                  key={f.key}
                  id={`format-${f.key}`}
                  role="tab"
                  aria-selected={tab === i}
                  tabIndex={tab === i ? 0 : -1}
                  onClick={() => setTab(i)}
                  className={`min-h-[44px] rounded-full border-2 px-5 font-semibold transition focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-mnorange ${tab === i ? 'border-transparent bg-gradient-to-r from-mnpink to-mnorange' : 'border-white/30 hover:border-white/60'}`}
                >
                  {f.name}
                </button>
              ))}
            </div>
            <p className="min-h-[3.4em] text-[#e9d6f0]" aria-live="polite">{formats[tab].text}</p>
          </div>
          <div className="flex justify-center">
            <PhoneMockup key={formats[tab].key} variant={formats[tab].key} className="w-[min(290px,78vw)]" />
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <h2 className="text-3xl font-black tracking-tight text-text-primary md:text-5xl">Start in three steps</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-3xl border-2 border-[#eadff0] p-6">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-mnpink to-mnorange text-lg font-black text-white">{i + 1}</span>
                <h3 className="mb-1.5 text-xl font-black text-text-primary">{s.title}</h3>
                <p className="text-text-secondary">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-mnblush">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[28px] bg-white p-8 text-center shadow-[0_30px_60px_-40px_rgba(59,13,74,0.55)]">
            <div className="mx-auto mb-4 grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-mnpink to-mnorange text-5xl font-black text-white ring-4 ring-white ring-offset-4 ring-offset-mnpink/30">
              {defaultContent.owner[0]}
            </div>
            <h3 className="text-2xl font-black text-text-primary">{defaultContent.owner}</h3>
            <p className="text-text-secondary">Owner, MN Agency</p>
          </div>
          <div className="min-w-0">
            <h2 className="text-3xl font-black tracking-tight text-text-primary md:text-5xl">About MN Agency</h2>
            <p className="mt-4 text-lg text-text-secondary">
              MN Agency is a live-streaming agency for hosts and agents. We bring people together who love to talk, sing, play games and entertain, and we give them the support to make it a real income. Whether you are going live for the first time or already have fans, we help you grow, stay safe and get paid fairly.
            </p>
            <p className="mt-4 text-lg text-text-secondary">The agency is owned and run by {defaultContent.owner}, who looks after every host personally.</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {['Hosts and agents welcome', 'Support in your language', 'Help every day of the week'].map((f) => (
                <li key={f} className="rounded-full border-2 border-[#eadff0] bg-white px-4 py-2 font-semibold text-text-primary">{f}</li>
              ))}
            </ul>
            <Link to="/about" className="mt-6 inline-block font-bold text-mnpink underline underline-offset-4">More about us</Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-2">
          <div className="min-w-0">
            <h2 className="text-3xl font-black tracking-tight text-text-primary md:text-5xl">Contact us</h2>
            <p className="mt-3 max-w-xl text-lg text-text-secondary">Ready to start? Send us your details and we will get back to you on WhatsApp.</p>
            <Link to="/contact" className={`${gradientBtn} mt-7`}>Open the contact form</Link>
          </div>
          <div className="grid gap-4">
            {waLink && (
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-3xl border-2 border-[#eadff0] p-5 transition hover:border-[#25d366]">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-[#25d366] text-white">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.6z" /><path d="M9 9.5c.5 2.5 2.5 4.5 5 5l1.2-1.2 2 1-.6 1.8c-4.2.4-8.8-4.2-8.4-8.4L10 7.1l1 2z" /></svg>
                </span>
                <span>
                  <b className="block text-lg text-text-primary">Inquire on WhatsApp</b>
                  <span className="text-text-secondary">+{phone}</span>
                </span>
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="flex items-center gap-4 rounded-3xl border-2 border-[#eadff0] p-5 transition hover:border-mnpink">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-mnpink text-white">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6l8.5 7 8.5-7" /></svg>
                </span>
                <span className="min-w-0">
                  <b className="block text-lg text-text-primary">Mail us</b>
                  <span className="break-all text-text-secondary">{email}</span>
                </span>
              </a>
            )}
            {!waLink && !email && (
              <p className="rounded-3xl border-2 border-dashed border-[#eadff0] p-5 text-text-secondary">
                Add the agency&apos;s WhatsApp number and email in Admin → Settings → Global to show them here.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
