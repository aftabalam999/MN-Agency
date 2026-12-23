import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import useContent from '../hooks/useContent';
import { SwooshTitle } from './parts';
import { PageTop, SectionWrap, RichText } from './blocks';
import { slugify } from './apps';

// /p/<name>: pages the admin adds in Site content → Extra pages.
const CustomPage = () => {
  const { slug } = useParams();
  const { content: c, loading } = useContent('pages');
  const page = (c.items || []).find((p) => p?.title && slugify(p.slug || p.title) === slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!page) {
    if (loading) return <div className="min-h-[60vh] bg-[#f6e3fb]" />;
    return <Navigate to="/" replace />;
  }
  const sections = (page.sections || []).filter((s) => s?.title || s?.body || s?.image);

  return (
    <>
      <PageTop>
        <SwooshTitle as="h1" text={page.title} className="text-4xl leading-tight text-mnink md:text-6xl" />
        {page.intro && <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#4b4462] md:text-xl">{page.intro}</p>}
      </PageTop>
      <SectionWrap inner="py-14 md:py-20">
        {page.image && <img src={page.image} alt="" className="mb-12 max-h-[460px] w-full rounded-[28px] object-cover" />}
        <div className="mx-auto grid max-w-4xl gap-12 text-lg leading-relaxed text-[#4b4462]">
          {sections.map((s, i) => (
            <section key={i}>
              {s.title && <h2 className="mb-3 text-2xl font-bold text-mnink md:text-3xl">{s.title}</h2>}
              {s.image && <img src={s.image} alt="" className="mb-5 w-full rounded-3xl object-cover" />}
              {s.body && <RichText text={s.body} />}
            </section>
          ))}
        </div>
      </SectionWrap>
    </>
  );
};

export default CustomPage;
