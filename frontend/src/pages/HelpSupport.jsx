import useContent, { waLink } from '../hooks/useContent';
import { PageHero, Band, H2, SmartLink, CtaBand, btnWhite } from '../components/ui';
import pastel from '../components/pastel';

// Edited in Admin → Site content → Help & FAQ.
const HelpSupport = () => {
  const { content: c, global } = useContent('page_help');
  const cards = (c.cards || []).filter((x) => x?.title);
  const faqs = (c.faqs || []).filter((x) => x?.q);
  const wa = waLink(global.whatsapp, `Hi ${global.owner}, I need help.`);

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero pill={c.pill} title={c.title} subtitle={c.subtitle} />

      {cards.length > 0 && (
        <Band>
          <div className="grid gap-5 md:grid-cols-3">
            {cards.map((card, i) => (
              <div key={i} className={`flex flex-col rounded-3xl p-6 ${pastel[i % pastel.length]}`}>
                <h3 className="mb-2 text-xl font-black text-text-primary">{card.title}</h3>
                <p className="mb-4 text-text-secondary">{card.text}</p>
                {card.link && <SmartLink to={card.link} className="mt-auto font-bold text-mnpink underline underline-offset-4">{card.linkText || 'Open'}</SmartLink>}
              </div>
            ))}
          </div>
        </Band>
      )}

      {faqs.length > 0 && (
        <Band tone="blush">
          <H2>{c.faqTitle}</H2>
          <div className="mt-10 grid max-w-4xl gap-3">
            {faqs.map((f, i) => (
              <details key={i} className="group rounded-2xl bg-white p-5 open:ring-2 open:ring-mnpink/30">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-text-primary">
                  {f.q}
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-mnblush text-xl text-mnpink transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-text-secondary">{f.a}</p>
              </details>
            ))}
          </div>
        </Band>
      )}

      <div className="pt-16 md:pt-24" />
      <CtaBand
        title={c.bannerTitle}
        text={c.bannerText}
        button="Send a message"
        secondary={wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btnWhite} !bg-white/15 !text-white`}>WhatsApp us</a>}
      />
    </div>
  );
};

export default HelpSupport;
