import useContent from '../hooks/useContent';
import { PageHero, Band, RichText } from './ui';

// Shared layout for the Privacy policy and Terms pages.
const LegalPage = ({ contentKey }) => {
  const { content: c } = useContent(contentKey);
  const sections = (c.sections || []).filter((s) => s?.title || s?.body);
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero pill="Legal" title={c.title} subtitle={c.intro}>
        {c.updated && <p className="mt-4 font-semibold text-text-primary">Last updated: {c.updated}</p>}
      </PageHero>
      <Band inner="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
        <nav aria-label="On this page" className="hidden lg:block">
          <ol className="sticky top-24 grid gap-1">
            {sections.map((s, i) => (
              <li key={i}><a href={`#s${i + 1}`} className="block rounded-xl px-3 py-2 text-text-secondary hover:bg-mnblush hover:text-text-primary">{i + 1}. {s.title}</a></li>
            ))}
          </ol>
        </nav>
        <div className="grid max-w-3xl gap-10">
          {sections.map((s, i) => (
            <section key={i} id={`s${i + 1}`} className="scroll-mt-24">
              <h2 className="mb-3 text-2xl font-black text-text-primary">{i + 1}. {s.title}</h2>
              <RichText text={s.body} className="text-text-secondary" />
            </section>
          ))}
        </div>
      </Band>
    </div>
  );
};

export default LegalPage;
