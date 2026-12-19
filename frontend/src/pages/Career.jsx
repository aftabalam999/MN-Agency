import { Link } from 'react-router-dom';
import useContent from '../hooks/useContent';
import PageSkeleton from '../components/PageSkeleton';
import { PageHero, Band, H2, Empty } from '../components/ui';
import pastel from '../components/pastel';

// Edited in Admin → Site content → Career page.
const Career = () => {
  const { content: c, loading } = useContent('career');
  if (loading) return <PageSkeleton />;

  const perks = (c.perks || []).filter((p) => p?.title);
  const jobs = (c.jobs || []).filter((j) => j?.title);

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero pill={c.hero?.pill} title={c.hero?.title} subtitle={c.hero?.subtitle} />

      {perks.length > 0 && (
        <Band>
          <H2>{c.perksHeader?.title}</H2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <div key={i} className={`rounded-3xl p-6 ${pastel[i % pastel.length]}`}>
                <h3 className="mb-2 text-xl font-black text-text-primary">{p.title}</h3>
                <p className="text-text-secondary">{p.desc}</p>
              </div>
            ))}
          </div>
        </Band>
      )}

      <Band tone="blush">
        <H2>{c.jobsHeader?.title}</H2>
        <div className="mt-10 grid gap-5">
          {jobs.length === 0 && <Empty>{c.emptyText}</Empty>}
          {jobs.map((job, i) => (
            <div key={i} className="flex flex-col gap-5 rounded-3xl bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div className="min-w-0">
                <div className="mb-3 flex flex-wrap gap-2">
                  {[job.department, job.type, job.location].filter(Boolean).map((t) => (
                    <span key={t} className="rounded-full bg-mnblush px-3 py-1 text-sm font-semibold text-mnpink">{t}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-black text-text-primary">{job.title}</h3>
                <p className="mt-2 max-w-2xl text-text-secondary">{job.description}</p>
              </div>
              <Link to="/contact" className="inline-flex min-h-[50px] flex-none items-center justify-center rounded-2xl bg-gradient-to-r from-mnpink to-mnorange px-6 font-bold text-white">
                Apply now
              </Link>
            </div>
          ))}
        </div>
      </Band>
    </div>
  );
};

export default Career;
