import { useEffect, useState } from 'react';
import api from '../services/api';
import SectionTitle from '../components/SectionTitle';
import MeetupCard from '../components/MeetupCard';
import useSettings from '../hooks/useSettings';

const Meetups = () => {
  const [meetups, setMeetups] = useState([]);
  const [loading, setLoading] = useState(true);
  const { settings, loading: settingsLoading } = useSettings();

  useEffect(() => {
    const fetchMeetups = async () => {
      try {
        const { data } = await api.get('/meetups');
        setMeetups(data);
      } catch (error) {
        console.error('Failed to fetch meetups', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMeetups();
  }, []);

  const sections = settings.meetup_sections || [];

  return (
    <div className="ui-section space-y-24">
      {settingsLoading ? (
        <div className="text-center py-20 font-bold text-primary animate-pulse">Loading sections...</div>
      ) : (
        sections.map((section, idx) => (
          <div key={idx} className="space-y-12">
            {/* Section Header */}
            <div className={`flex flex-col ${section.image ? 'md:flex-row items-center gap-12' : ''}`}>
              <div className={`${section.image ? 'md:w-1/2 text-left' : 'w-full'}`}>
                <SectionTitle pill={section.pill} title={section.title} subtext={section.subtext} />
              </div>
              {section.image && (
                <div className="md:w-1/2">
                  <img src={section.image} alt={section.title} className="w-full h-auto rounded-[3rem] shadow-2xl object-cover max-h-[450px]" />
                </div>
              )}
            </div>

            {/* Meetups belonging to this section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {meetups.filter(m => m.section?.trim().toLowerCase() === section.title?.trim().toLowerCase()).length > 0 ? (
                meetups.filter(m => m.section?.trim().toLowerCase() === section.title?.trim().toLowerCase()).map(meetup => (
                  <MeetupCard key={meetup._id} meetup={meetup} />
                ))
              ) : (
                <div className="col-span-full text-center text-text-secondary/50 py-10 border-2 border-dashed border-gray-100 rounded-3xl">
                  No upcoming events for {section.title} yet.
                </div>
              )}
            </div>
            
            {idx < sections.length - 1 && <hr className="border-gray-100 mt-16" />}
          </div>
        ))
      )}

      {/* Unassigned Meetups (if any) */}
      {meetups.filter(m => !m.section || !sections.find(s => s.title?.trim().toLowerCase() === m.section?.trim().toLowerCase())).length > 0 && (
        <div className="space-y-12 pt-12 border-t border-gray-200">
           <SectionTitle pill="Other" title="More Events" subtext="Explore more community gatherings." />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {meetups.filter(m => !m.section || !sections.find(s => s.title?.trim().toLowerCase() === m.section?.trim().toLowerCase())).map(meetup => (
               <MeetupCard key={meetup._id} meetup={meetup} />
             ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default Meetups;
