import { useEffect } from 'react';
import useContent from '../hooks/useContent';
import { SwooshTitle } from './parts';
import { RichText } from './blocks';

// Terms, Privacy and Child Safety pages.
const Policy = ({ contentKey }) => {
  const { content: c } = useContent(contentKey);
  const sections = (c.sections || []).filter((s) => s?.title || s?.body);

  useEffect(() => { window.scrollTo(0, 0); }, [contentKey]);

  return (
    <>
      <section className="bg-[linear-gradient(135deg,#ecd6ff_0%,#f6e3fb_45%,#e9d5ff_100%)]">
        <div className="mx-auto max-w-4xl px-4 py-16 md:px-8 md:py-20">
          <SwooshTitle as="h1" text={c.title} className="text-4xl leading-tight md:text-6xl" />
          {c.updated && <p className="mt-8 font-semibold text-[#4b4462]">Last updated: {c.updated}</p>}
          {c.intro && <p className="mt-6 text-lg leading-relaxed text-[#4b4462] md:text-xl">{c.intro}</p>}
        </div>
      </section>
      <div className="mx-auto grid max-w-4xl gap-10 px-4 py-14 text-lg leading-relaxed text-[#4b4462] md:px-8 md:py-20">
        {sections.map((s, i) => (
          <section key={i}>
            <h2 className="mb-3 text-2xl font-bold text-mnink">{i + 1}. {s.title}</h2>
            <RichText text={s.body} />
          </section>
        ))}
      </div>
    </>
  );
};

export default Policy;
