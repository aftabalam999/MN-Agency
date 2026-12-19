import { useState } from 'react';
import { Link } from 'react-router-dom';
import useContent, { waLink } from '../hooks/useContent';
import PageSkeleton from '../components/PageSkeleton';
import PhoneMockup from '../components/PhoneMockup';
import { Band, H2, Lead, NumberBadge, btnMain, btnGhost, ContactCards } from '../components/ui';
import pastel from '../components/pastel';
import { Avatar, OwnerCard } from '../components/Owner';

// All text on this page is edited in Admin → Site content → Home page.

const icons = [
  <svg key="0" viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true"><rect x="4" y="12" width="40" height="26" rx="6" fill="#ff2d87" /><circle cx="24" cy="25" r="7" fill="#fff" /><path d="M24 21v8M21.5 23h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" stroke="#ff2d87" strokeWidth="1.6" fill="none" /></svg>,
  <svg key="1" viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true"><rect x="5" y="11" width="38" height="28" rx="6" fill="#ff8a1f" /><rect x="28" y="20" width="15" height="10" rx="4" fill="#fff" /><circle cx="34" cy="25" r="2.2" fill="#ff8a1f" /></svg>,
  <svg key="2" viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true"><rect x="7" y="20" width="34" height="22" rx="4" fill="#12b886" /><rect x="5" y="14" width="38" height="9" rx="3" fill="#0ca678" /><rect x="21" y="14" width="6" height="28" fill="#fff" /><path d="M24 14c-3-7-11-7-10-2 1 3 7 2 10 2 3 0 9 1 10-2 1-5-7-5-10 2z" fill="#0ca678" /></svg>,
  <svg key="3" viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true"><rect x="6" y="28" width="8" height="14" rx="2" fill="#228be6" /><rect x="20" y="19" width="8" height="23" rx="2" fill="#228be6" /><rect x="34" y="9" width="8" height="33" rx="2" fill="#228be6" /><path d="M8 22l13-9 8 5 13-11" stroke="#1971c2" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>,
  <svg key="4" viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true"><path d="M24 6l5.5 11.2 12.3 1.8-8.9 8.7 2.1 12.3L24 34.2 13 40l2.1-12.3-8.9-8.7 12.3-1.8z" fill="#7950f2" /></svg>,
];
const variants = ['live', 'party', 'pk'];

const Home = () => {
  const { content: c, global, loading } = useContent('page_home');
  const [tab, setTab] = useState(0);

  if (loading) return <PageSkeleton />;

  const benefits = (c.benefits || []).filter((b) => b?.title);
  const formats = (c.formats || []).filter((f) => f?.name);
  const steps = (c.steps || []).filter((s) => s?.title);
  const stats = (c.stats || []).filter((s) => s?.value);
  const tags = (c.aboutTags || []).filter((t) => t?.text);
  const cur = Math.min(tab, Math.max(formats.length - 1, 0));
  const wa = waLink(global.whatsapp, `Hi ${global.owner}, I want to join ${global.name1} ${global.name2}.`);

  const onTabKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (cur + (e.key === 'ArrowRight' ? 1 : formats.length - 1)) % formats.length;
    setTab(next);
    document.getElementById(`format-${next}`)?.focus();
  };

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      {/* Hero */}
      <section className="relative bg-mnblush bg-[radial-gradient(60%_80%_at_85%_30%,rgba(255,138,31,0.33),transparent_70%),radial-gradient(50%_70%_at_10%_90%,rgba(255,45,135,0.27),transparent_70%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="min-w-0">
            {c.heroPill && <div className="mb-6 inline-flex rounded-full bg-white/70 px-4 py-1.5 text-sm font-bold text-mnpink">{c.heroPill}</div>}
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-text-primary md:text-6xl">{c.heroTitle}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">{c.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className={btnMain}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 17l2 2a2 2 0 0 0 3-3" /><path d="M14 14l2.5 2.5a2 2 0 0 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a2 2 0 0 1-3-3l2.8-2.8a5 5 0 0 1 6.4-.6l.5.3" /><path d="M21 3l1 11h-2M3 3L2 14l6.5 6.5a2 2 0 0 0 3-3M3 4h8" /></svg>
                {c.heroCta}
              </Link>
              {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={btnGhost}>Chat on WhatsApp</a>}
            </div>
            {global.owner && (
              <div className="mt-8 flex items-center gap-3 text-text-secondary">
                <Avatar global={global} size="h-11 w-11 text-base" plain />
                <div>
                  Owned and managed by <strong className="text-text-primary">{global.owner}</strong>
                  <br />Replies personally to every new host
                </div>
              </div>
            )}
          </div>

          <div className="relative flex justify-center py-2" aria-label="Phone showing a live stream">
            <PhoneMockup variant="party" className="!absolute left-0 top-1/2 hidden w-[210px] -translate-y-1/2 -rotate-[8deg] opacity-70 xl:block" />
            <PhoneMockup variant="pk" className="!absolute right-0 top-1/2 hidden w-[210px] -translate-y-1/2 rotate-[8deg] opacity-70 xl:block" />
            <PhoneMockup variant="live" image={c.heroImage} alt="" className="z-10 w-[min(290px,78vw)]" />
          </div>
        </div>
      </section>

      {/* Stats */}
      {c.showStats && stats.length > 0 && (
        <section className="bg-mnplum text-white">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3 md:px-8">
            {stats.map((s, i) => (
              <div key={i}>
                <div className="bg-gradient-to-r from-mnpink to-mnorange bg-clip-text text-4xl font-black text-transparent md:text-5xl">{s.value}</div>
                <div className="mt-1 text-[#e9d6f0]">{s.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Benefits */}
      {c.showBenefits && benefits.length > 0 && (
        <Band>
          <H2>{c.benefitsTitle}</H2>
          <Lead>{c.benefitsSubtitle}</Lead>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <div key={i} className={`rounded-3xl p-6 ${pastel[i % 4]}`}>
                {b.image ? <img src={b.image} alt="" className="h-12 w-12 rounded-xl object-cover" /> : icons[i % icons.length]}
                <h3 className="mb-2 mt-4 text-xl font-black text-text-primary">{b.title}</h3>
                <p className="text-text-secondary">{b.desc}</p>
              </div>
            ))}
          </div>
        </Band>
      )}

      {/* Discover */}
      {c.showFormats && formats.length > 0 && (
        <Band tone="plum" inner="grid items-center gap-12 lg:grid-cols-2">
          <div className="min-w-0">
            <H2>{c.formatsTitle}</H2>
            <Lead dark>{c.formatsSubtitle}</Lead>
            <div role="tablist" aria-label="Streaming formats" className="mb-5 mt-7 flex flex-wrap gap-2.5" onKeyDown={onTabKey}>
              {formats.map((f, i) => (
                <button
                  key={i}
                  id={`format-${i}`}
                  role="tab"
                  aria-selected={cur === i}
                  tabIndex={cur === i ? 0 : -1}
                  onClick={() => setTab(i)}
                  className={`min-h-[44px] rounded-full border-2 px-5 font-semibold transition focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-mnorange ${cur === i ? 'border-transparent bg-gradient-to-r from-mnpink to-mnorange' : 'border-white/30 hover:border-white/60'}`}
                >
                  {f.name}
                </button>
              ))}
            </div>
            <p className="min-h-[3.4em] text-[#e9d6f0]" aria-live="polite">{formats[cur]?.text}</p>
          </div>
          <div className="flex justify-center">
            <PhoneMockup key={cur} variant={variants[cur % 3]} image={formats[cur]?.image} alt={formats[cur]?.name} className="w-[min(290px,78vw)]" />
          </div>
        </Band>
      )}

      {/* Steps */}
      {c.showSteps && steps.length > 0 && (
        <Band>
          <H2>{c.stepsTitle}</H2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={i} className="rounded-3xl border-2 border-mnline p-6">
                <NumberBadge n={i + 1} />
                <h3 className="mb-1.5 text-xl font-black text-text-primary">{s.title}</h3>
                <p className="text-text-secondary">{s.text}</p>
              </div>
            ))}
          </div>
        </Band>
      )}

      {/* About */}
      {c.showAbout && (
        <Band tone="blush" inner="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <OwnerCard global={global} />
          <div className="min-w-0">
            <H2>{c.aboutTitle}</H2>
            <p className="mt-4 whitespace-pre-line text-lg text-text-secondary">{c.aboutText}</p>
            {tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {tags.map((t, i) => (
                  <li key={i} className="rounded-full border-2 border-mnline bg-white px-4 py-2 font-semibold text-text-primary">{t.text}</li>
                ))}
              </ul>
            )}
            <Link to="/about" className="mt-6 inline-block font-bold text-mnpink underline underline-offset-4">More about us</Link>
          </div>
        </Band>
      )}

      {/* Contact */}
      {c.showContact && (
        <Band inner="grid items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <H2>{c.contactTitle}</H2>
            <Lead>{c.contactText}</Lead>
            <Link to="/contact" className={`${btnMain} mt-7`}>Open the contact form</Link>
          </div>
          <ContactCards global={global} />
        </Band>
      )}
    </div>
  );
};

export default Home;
