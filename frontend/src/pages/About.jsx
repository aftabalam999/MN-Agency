import SectionTitle from '../components/SectionTitle';

const About = () => {
  return (
    <div className="ui-section">
      <SectionTitle pill="Story" title="About MN Agency" subtext="We bridge the gap between talented individuals and world-class live streaming platforms." />
      <div className="max-w-4xl mx-auto prose prose-lg mt-10 text-text-secondary leading-relaxed">
        <p className="mb-6 text-center">MN Agency was founded on the principle that digital creators deserve powerful representation, secure payments, and global reach. We work seamlessly with mega-apps to onboard new broadcasting talent in localized regions quickly.</p>
        <div className="grid md:grid-cols-2 gap-8 my-10">
          <div className="bg-white rounded-2xl shadow-card p-8 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
            <h3 className="text-2xl font-bold text-text-primary mb-4">Our Mission</h3>
            <p>To empower creators by handling the logistics, payouts, and VIP support seamlessly allowing them to focus entirely on building their community.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-card p-8 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
            <h3 className="text-2xl font-bold text-text-primary mb-4">Our Vision</h3>
            <p>To become the leading talent house globally, providing fair, transparent, and immediate access to top streaming service infrastructures autonomously.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
