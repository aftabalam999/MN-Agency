import { useEffect } from 'react';
import useContent from '../hooks/useContent';
import { SwooshTitle } from './parts';
import { PageTop, SectionWrap, AppCards } from './blocks';
import { appList } from './apps';

// /apps: every app MN Agency works with.
const AppsPage = () => {
  const { content: c } = useContent('apps');
  const apps = appList(c.items);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <PageTop>
        <SwooshTitle as="h1" text={c.title} className="text-4xl leading-tight text-mnink md:text-6xl" />
        {c.text && <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#4b4462] md:text-xl">{c.text}</p>}
      </PageTop>
      <SectionWrap inner="py-16 md:py-20">
        {apps.length ? <AppCards apps={apps} /> : <p className="text-center text-lg text-[#6d6680]">Apps will be listed here soon.</p>}
      </SectionWrap>
    </>
  );
};

export default AppsPage;
