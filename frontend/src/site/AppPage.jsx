import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import useContent, { waLink } from '../hooks/useContent';
import PhoneMockup from '../components/PhoneMockup';
import { SwooshTitle, AgencyButton } from './parts';
import { SectionWrap, NumberCards, DownloadRow, AppLogo, RichText } from './blocks';
import { WhatsAppIcon } from './icons';
import { appList, appDownloads } from './apps';

const CopyId = ({ value }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard not available */ }
  };
  return (
    <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl bg-white/70 px-4 py-2.5 text-mnink ring-1 ring-white">
      <span className="text-[#6d6680]">Agency ID</span>
      <b className="text-xl tracking-wide">{value}</b>
      <button type="button" onClick={copy} className="min-h-[36px] rounded-xl bg-mnviolet px-3 text-sm font-bold text-white">
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
};

// /apps/<name>: how to join one app through MN Agency.
const AppPage = () => {
  const { slug } = useParams();
  const { content: c, global, loading } = useContent('apps');
  const { content: agency } = useContent('agency');
  const app = appList(c.items).find((a) => a.slug === slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!app) {
    if (loading) return <div className="min-h-[60vh] bg-[#f6e3fb]" />;
    return <Navigate to="/apps" replace />;
  }

  const wa = waLink(global.whatsapp, `Hi ${global.owner}, I want to join ${app.name} with ${global.name}.`);
  const link = app.agencyLink || wa || '/#contact';
  // Apps without their own benefits or steps use the agency's.
  const ownBenefits = (app.benefits || []).filter((b) => b?.title);
  const benefits = ownBenefits.length ? ownBenefits : (agency.cards || []).filter((b) => b?.title);
  const ownSteps = (app.steps || []).filter((s) => s?.title);
  const steps = ownSteps.length ? ownSteps : [
    { title: `Download ${app.name}`, text: 'Install the app and create your account.' },
    { title: 'Use our agency link', text: `Tap the agency link or enter the ${global.name} ID in the app.` },
    { title: 'Message us', text: `Send us your ${app.name} user ID on WhatsApp so we can welcome you.` },
  ];

  return (
    <>
      <section className="relative -mt-16 overflow-hidden bg-[linear-gradient(135deg,#d7b2ff_0%,#ecc3f4_38%,#d9b9ff_70%,#eab0ea_100%)] pt-16 md:-mt-20 md:pt-20">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[440px] w-[440px] rounded-full bg-[#f6b4e6]/50 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-4 pb-20 pt-8 md:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <Link to="/apps" className="font-semibold text-[#5b3c8c] hover:underline">← All apps</Link>
            <div className="mt-6 flex items-center gap-4">
              <AppLogo app={app} className="h-20 w-20 text-3xl" />
              <h1 className="text-5xl font-black tracking-tight text-white [filter:drop-shadow(0_3px_10px_rgba(110,40,190,.45))] md:text-7xl">{app.name}</h1>
            </div>
            {app.tagline && <p className="mt-6 max-w-[640px] text-xl leading-relaxed text-[#3f3657] md:text-2xl">{app.tagline}</p>}
            <div className="mt-8 max-w-[640px]"><AgencyButton to={link} big>{app.buttonText || `Join ${app.name} agency`}</AgencyButton></div>
            {app.agencyId && <div className="mt-6"><CopyId value={app.agencyId} /></div>}
            <div className="mt-8"><DownloadRow items={appDownloads(app)} /></div>
          </div>
          <div className="mx-auto w-[62%] max-w-[280px]" aria-hidden="true">
            <PhoneMockup variant="live" image={app.screenshot} />
          </div>
        </div>
      </section>

      {app.about && (
        <SectionWrap inner="pt-20 md:pt-28 pb-0">
          <SwooshTitle text={`About ${app.name}`} className="text-center text-[34px] leading-tight sm:text-5xl" />
          <div className="mx-auto mt-10 max-w-4xl text-lg leading-relaxed text-[#4b4462] md:text-xl"><RichText text={app.about} /></div>
        </SectionWrap>
      )}

      {benefits.length > 0 && (
        <SectionWrap inner="pt-20 md:pt-28 pb-0">
          <SwooshTitle text={app.benefitsTitle || 'Why join with MN Agency'} className="text-center text-[34px] leading-tight sm:text-5xl" />
          <div className="mt-14"><NumberCards items={benefits} /></div>
        </SectionWrap>
      )}

      {steps.length > 0 && (
        <SectionWrap inner="pt-20 md:pt-28 pb-0">
          <SwooshTitle text={app.stepsTitle || 'How to join'} className="text-center text-[34px] leading-tight sm:text-5xl" />
          <div className="mt-14"><NumberCards items={steps} cols="md:grid-cols-3" /></div>
        </SectionWrap>
      )}

      <SectionWrap inner="py-20 md:py-28">
        <div className="flex flex-col items-center gap-6 rounded-[32px] bg-[linear-gradient(135deg,#f7eeff_0%,#f2dcfb_45%,#dfc0ff_100%)] px-6 py-12 text-center md:py-16">
          <h2 className="text-3xl font-black text-mnink md:text-5xl">Ready to start on {app.name}?</h2>
          <p className="max-w-xl text-lg text-[#5b5470]">Message us and our team will add you to {global.name} and help you go live.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <AgencyButton to={link}>{app.buttonText || `Join ${app.name} agency`}</AgencyButton>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-mnink bg-white px-6 text-lg font-bold text-mnink">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25d366] text-white"><WhatsAppIcon className="h-5 w-5" /></span>
                Ask on WhatsApp
              </a>
            )}
          </div>
        </div>
      </SectionWrap>
    </>
  );
};

export default AppPage;
