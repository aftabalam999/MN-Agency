import useContent from '../hooks/useContent';
import PageSkeleton from '../components/PageSkeleton';
import { OwnerCard } from '../components/Owner';
import { PageHero, Band, H2, RichText, CtaBand } from '../components/ui';
import pastel from '../components/pastel';

// Edited in Admin → Site content → About page.
const About = () => {
  const { content: c, global, loading } = useContent('page_about');
  if (loading) return <PageSkeleton />;

  const cards = (c.cards || []).filter((x) => x?.title);
  const values = (c.values || []).filter((x) => x?.title);

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero
        pill={c.pill}
        title={c.title}
        subtitle={c.subtitle}
        aside={c.image ? <img src={c.image} alt="" className="aspect-[4/3] w-full rounded-[32px] object-cover shadow-[0_30px_60px_-30px_rgba(59,13,74,0.5)]" /> : null}
      />

      <Band inner="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <RichText text={c.story} className="text-lg text-text-secondary" />
        <div className="grid content-start gap-5">
          {cards.map((card, i) => (
            <div key={i} className={`rounded-3xl p-6 ${pastel[i % pastel.length]}`}>
              <h3 className="mb-2 text-xl font-black text-text-primary">{card.title}</h3>
              <p className="text-text-secondary">{card.text}</p>
            </div>
          ))}
        </div>
      </Band>

      {values.length > 0 && (
        <Band tone="plum">
          <H2>{c.valuesTitle}</H2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={i} className="rounded-3xl bg-white/10 p-6">
                <span className="mb-4 block h-1.5 w-10 rounded-full bg-gradient-to-r from-mnpink to-mnorange" />
                <h3 className="mb-2 text-xl font-black">{v.title}</h3>
                <p className="text-[#e9d6f0]">{v.text}</p>
              </div>
            ))}
          </div>
        </Band>
      )}

      <Band tone="blush" inner="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <OwnerCard global={global} />
        <div className="min-w-0">
          <H2>{c.ownerTitle}</H2>
          <p className="mt-4 whitespace-pre-line text-lg text-text-secondary">{c.ownerText}</p>
        </div>
      </Band>

      <div className="pt-16 md:pt-24" />
      <CtaBand title="Ready to go live?" text={`Join ${global.name1} ${global.name2} today.`} button="Contact us" />
    </div>
  );
};

export default About;
