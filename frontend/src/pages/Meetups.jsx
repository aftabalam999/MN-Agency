import { useEffect, useState } from 'react';
import api from '../services/api';
import useContent from '../hooks/useContent';
import MeetupCard from '../components/MeetupCard';
import { PageHero, Band, H2, Lead, Pill, Empty, LoadingGrid } from '../components/ui';

// Events and their sections are managed in Admin → Meetups;
// the page header in Admin → Site content → Meetups page.
const same = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();

const Meetups = () => {
  const { content: c, settings, loading: settingsLoading } = useContent('page_meetups');
  const [meetups, setMeetups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/meetups')
      .then(({ data }) => setMeetups(Array.isArray(data) ? data : []))
      .catch((err) => console.error('Failed to fetch meetups', err))
      .finally(() => setLoading(false));
  }, []);

  const sections = (Array.isArray(settings.meetup_sections) ? settings.meetup_sections : []).filter((s) => s?.title);
  const unassigned = meetups.filter((m) => !sections.some((s) => same(s.title, m.section)));

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero pill={c.pill} title={c.title} subtitle={c.subtitle} />
      {loading || settingsLoading ? (
        <Band><LoadingGrid count={3} /></Band>
      ) : meetups.length === 0 ? (
        <Band><div className="grid"><Empty>{c.emptyText}</Empty></div></Band>
      ) : (
        <>
          {sections.map((section, idx) => {
            const items = meetups.filter((m) => same(m.section, section.title));
            return (
              <Band key={idx} tone={idx % 2 ? 'blush' : 'white'}>
                <div className={`mb-10 grid items-center gap-8 ${section.image ? 'lg:grid-cols-2' : ''}`}>
                  <div className="min-w-0">
                    <Pill>{section.pill}</Pill>
                    <H2>{section.title}</H2>
                    <Lead>{section.subtext}</Lead>
                  </div>
                  {section.image && <img src={section.image} alt="" className="max-h-[380px] w-full rounded-[32px] object-cover" />}
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.length > 0 ? items.map((m) => <MeetupCard key={m._id} meetup={m} />) : <Empty>No events in {section.title} yet.</Empty>}
                </div>
              </Band>
            );
          })}
          {unassigned.length > 0 && (
            <Band tone={sections.length % 2 ? 'blush' : 'white'}>
              {sections.length > 0 && <H2 className="mb-10">More events</H2>}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {unassigned.map((m) => <MeetupCard key={m._id} meetup={m} />)}
              </div>
            </Band>
          )}
        </>
      )}
    </div>
  );
};

export default Meetups;
