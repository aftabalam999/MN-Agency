const MeetupCard = ({ meetup }) => {
  return (
    <div className="bg-card rounded-2xl shadow-card overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex flex-col group">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={meetup?.image || 'https://via.placeholder.com/600x400'} 
          alt={meetup?.title || 'Meetup'} 
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-primary mb-3 tracking-wider uppercase">
          {meetup?.date ? new Date(meetup.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : (meetup?.createdAt ? new Date(meetup.createdAt).toLocaleDateString() : 'Upcoming')}
        </span>
        <h3 className="text-xl font-bold text-text-primary mb-3 line-clamp-2 leading-snug">
          {meetup?.title || 'Amazing Meetup Title Goes Here'}
        </h3>
        <p className="text-text-secondary mb-6 line-clamp-3 leading-relaxed">
          {meetup?.description || 'This represents the placeholder description for meetup content when data is unavailable natively passed to the card.'}
        </p>
      </div>
    </div>
  );
};

export default MeetupCard;
