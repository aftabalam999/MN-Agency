import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import useSettings from '../hooks/useSettings';
import FadeIn from '../components/FadeIn';
import PageSkeleton from '../components/PageSkeleton';

const Career = () => {
  const { settings, loading } = useSettings();

  const jobs = settings.career?.jobs || [
    {
      title: "Senior Talent Manager",
      department: "Operations",
      location: "Remote / Global",
      type: "Full-Time",
      description: "Manage a portfolio of high-performing creators, guide their daily streaming schedules, and optimize their revenue strategies."
    },
    {
      title: "Social Media Strategist",
      department: "Marketing",
      location: "Remote / Global",
      type: "Full-Time",
      description: "Develop and execute viral campaigns, manage our brand identity across multiple platforms, and engage with the digital creator community."
    },
    {
      title: "Content Quality Analyst",
      department: "Compliance",
      location: "Remote / Global",
      type: "Contract",
      description: "Review creator content, ensure compliance with platform guidelines, and maintain the high standard of our agency network."
    }
  ];

  const perks = settings.career?.perks || [
    { icon: "🌍", title: "Work Anywhere", desc: "100% remote work culture. Work from anywhere in the world." },
    { icon: "💰", title: "Competitive Pay", desc: "Top-tier compensation packages with performance-based bonuses." },
    { icon: "📈", title: "Rapid Growth", desc: "Fast-track your career in the booming creator economy sector." },
    { icon: "🤝", title: "Amazing Team", desc: "Collaborate with a diverse, global team of driven professionals." }
  ];

  if (loading) {
    return <PageSkeleton />;
  }

  return (
    <div className="ui-section space-y-24">
      {/* Hero Section */}
      <FadeIn direction="up">
        <div className="text-center max-w-3xl mx-auto mt-10">
          <div className="ui-pill mx-auto">{settings.career?.hero?.pill || 'Join the Team'}</div>
          <h1 
            className="text-5xl md:text-7xl font-black text-text-primary tracking-tight leading-tight mb-6"
            dangerouslySetInnerHTML={{ __html: settings.career?.hero?.title || 'Build the <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#1B8A7E]">Future</span> of Talent' }}
          />
          <p className="text-xl text-text-secondary font-medium leading-relaxed">
            {settings.career?.hero?.subtitle || 'At MN Agency, we are revolutionizing the creator economy. Join our dynamic team and help empower the next generation of global stars.'}
          </p>
        </div>
      </FadeIn>

      {/* Perks Section */}
      <FadeIn direction="up" delay={0.2}>
        <section className="bg-surface/50 rounded-[3rem] p-8 md:p-20 border border-gray-100">
          <div className="text-center mb-16">
            <SectionTitle 
              pill={settings.career?.perksHeader?.pill || 'Perks'} 
              title={settings.career?.perksHeader?.title || 'Why Work With Us?'} 
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {perks.filter(p => p.title).map((perk, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-50 hover:border-primary/20 hover:shadow-xl transition-all duration-300 group">
                <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform origin-left">{perk.icon}</div>
                <h3 className="text-xl font-black text-text-primary mb-3">{perk.title}</h3>
                <p className="text-text-secondary leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Open Positions */}
      <FadeIn direction="up">
        <section>
          <div className="text-center mb-16">
            <SectionTitle 
              pill={settings.career?.jobsHeader?.pill || 'Hiring'} 
              title={settings.career?.jobsHeader?.title || 'Open Positions'} 
            />
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {jobs.filter(j => j.title).map((job, i) => (
              <FadeIn direction="up" delay={i * 0.1} key={i}>
                <div className="group bg-white border border-gray-100 p-8 md:p-10 rounded-[2.5rem] hover:border-primary/30 hover:shadow-2xl transition-all duration-500 relative overflow-hidden flex flex-col md:flex-row gap-8 justify-between items-center">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="flex-1 relative z-10 w-full">
                    <div className="flex flex-wrap gap-3 mb-4">
                      <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider">{job.department}</span>
                      <span className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-500 text-xs font-bold uppercase tracking-wider">{job.type}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-text-primary mb-3 group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex items-center gap-2 text-text-secondary font-medium mb-4">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      {job.location}
                    </div>
                    <p className="text-text-secondary/80 leading-relaxed max-w-2xl">{job.description}</p>
                  </div>

                  <div className="shrink-0 relative z-10 w-full md:w-auto">
                    <Link to="/contact" className="inline-flex w-full md:w-auto items-center justify-center gap-2 bg-text-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary hover:-translate-y-1 hover:shadow-xl transition-all">
                      Apply Now
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Spacing */}
      <div className="h-10"></div>
    </div>
  );
};

export default Career;
