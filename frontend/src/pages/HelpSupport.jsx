import FadeIn from '../components/FadeIn';
import { Link } from 'react-router-dom';

const HelpCard = ({ icon, title, desc, link, linkText }) => (
  <div className="bg-white border border-gray-100 rounded-3xl p-8 hover:border-primary/20 hover:shadow-xl transition-all duration-300 group">
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-black text-text-primary mb-3 group-hover:text-primary transition-colors">{title}</h3>
    <p className="text-text-secondary leading-relaxed mb-4">{desc}</p>
    {link && (
      <Link to={link} className="text-primary font-bold text-sm hover:underline">
        {linkText} →
      </Link>
    )}
  </div>
);

const HelpSupport = () => {
  const faqs = [
    { q: "How do I join MN Agency as a host or creator?", a: "Visit our Contact page and fill out the application form. Our team will review your profile and reach out within 3–5 business days." },
    { q: "What services does MN Agency provide?", a: "We offer talent management, content strategy, monetization support, brand partnerships, and access to exclusive meetup events for creators and hosts." },
    { q: "How do I attend a meetup event?", a: "Browse our Meetups page to see all upcoming events. Click on any event for details and registration information." },
    { q: "How can I track my earnings and performance?", a: "Once you are onboarded as a talent, you will have access to a personalized dashboard where you can track your performance metrics and earnings." },
    { q: "How long does the onboarding process take?", a: "The onboarding process typically takes 1–2 weeks, depending on the completeness of your profile and the alignment with our talent requirements." },
    { q: "Can I leave the agency if I want to?", a: "Yes. We believe in transparent, fair partnerships. Please refer to your individual contract terms for details on notice periods and exit procedures." },
  ];

  return (
    <div className="ui-section space-y-20">
      <FadeIn direction="up">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="ui-pill mx-auto">Support</div>
          <h1 className="text-5xl md:text-6xl font-black text-text-primary tracking-tight leading-tight mb-6">
            Help &amp; Support
          </h1>
          <p className="text-text-secondary text-xl leading-relaxed">
            We're here to help! Find answers to common questions or get in touch with our support team directly.
          </p>
        </div>
      </FadeIn>

      {/* Quick Links */}
      <FadeIn direction="up" delay={0.1}>
        <div className="grid md:grid-cols-3 gap-8">
          <HelpCard
            icon="📬"
            title="Contact Us"
            desc="Have a specific question? Send us a message and our team will respond within 24 hours."
            link="/contact"
            linkText="Go to Contact Page"
          />
          <HelpCard
            icon="🗓️"
            title="Join a Meetup"
            desc="Connect with other creators and hosts at our exclusive community events worldwide."
            link="/meetup"
            linkText="Browse Events"
          />
          <HelpCard
            icon="💼"
            title="Join the Team"
            desc="Interested in working with MN Agency? Explore open positions on our Careers page."
            link="/career"
            linkText="View Openings"
          />
        </div>
      </FadeIn>

      {/* FAQ Section */}
      <FadeIn direction="up" delay={0.1}>
        <div>
          <div className="text-center mb-12">
            <div className="ui-pill mx-auto">FAQ</div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <FadeIn direction="up" delay={i * 0.05} key={i}>
                <details className="group bg-white border border-gray-100 rounded-2xl p-6 cursor-pointer hover:border-primary/20 transition-all duration-300 open:border-primary/30 open:shadow-md">
                  <summary className="flex justify-between items-center font-black text-text-primary text-lg list-none">
                    {faq.q}
                    <span className="text-primary text-2xl font-bold ml-4 shrink-0 group-open:rotate-45 transition-transform duration-300">+</span>
                  </summary>
                  <p className="mt-4 text-text-secondary leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Contact Banner */}
      <FadeIn direction="up">
        <div className="bg-primary rounded-[3rem] p-12 md:p-16 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Still have questions?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Our support team is available Monday–Friday, 9 AM – 6 PM (GMT). We aim to respond to all queries within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="mailto:support@mnagency.cv" className="bg-white text-primary font-black px-8 py-4 rounded-2xl hover:bg-white/90 hover:-translate-y-1 transition-all shadow-lg">
              📧 support@mnagency.cv
            </a>
            <Link to="/contact" className="bg-white/10 text-white font-bold px-8 py-4 rounded-2xl border-2 border-white/30 hover:bg-white/20 transition-all">
              Open a Ticket
            </Link>
          </div>
        </div>
      </FadeIn>

      <div className="h-4"></div>
    </div>
  );
};

export default HelpSupport;
