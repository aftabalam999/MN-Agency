const formatDate = (meetup) => {
  if (!meetup?.date) return 'Upcoming';
  // A plain "2026-05-20" is a calendar date: show it as written, not shifted by time zone.
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(meetup.date);
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(meetup.date);
  return Number.isNaN(d.getTime()) ? meetup.date : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};

const MeetupCard = ({ meetup }) => (
  <div className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-mnline transition hover:shadow-[0_24px_40px_-24px_rgba(59,13,74,0.45)]">
    <div className="relative h-56 overflow-hidden bg-mnblush">
      {meetup?.image && <img src={meetup.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
      <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-sm font-bold text-mnpink">{formatDate(meetup)}</span>
    </div>
    <div className="flex flex-grow flex-col p-6">
      <h3 className="mb-2 text-xl font-black leading-snug text-text-primary">{meetup?.title}</h3>
      <p className="whitespace-pre-line leading-relaxed text-text-secondary">{meetup?.description}</p>
    </div>
  </div>
);

export default MeetupCard;
