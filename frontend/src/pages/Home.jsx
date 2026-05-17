import { useState } from 'react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero.png';
import useSettings from '../hooks/useSettings';
import FadeIn from '../components/FadeIn';
import PageSkeleton from '../components/PageSkeleton';

const Home = () => {
  const { settings, loading } = useSettings();
  const [activeBenefit, setActiveBenefit] = useState(0);

  // Default Content if settings are not loaded
  const defaultContent = {
    hero: {
      pill: 'Leading Talent Agency',
      title: 'Develop your skills in a <span class="text-primary underline decoration-8 underline-offset-[12px]">new & unique way</span>',
      subtitle: "Join the world's most innovative talent network. Empowering creators to monetize their passion and reach a global audience.",
      image: heroImg,
      ctaText: 'Enroll Now',
      watchDemoUrl: '#',
      card1Value: '5k+',
      card1Label: 'Active Hosts',
      card2Value: '$25.4k',
      card2Label: 'Monthly Earnings'
    },
    logos: {
      list: ['DUOLINGO', 'MAGIC LEAP', 'MICROSOFT', 'CODECOV', 'USER TESTING']
    },
    benefits: {
      pill: 'Our Benefits',
      title: 'Why Join Our Online <span class="text-primary">Learning Community?</span>',
      items: [
        { title: 'Online Degrees', desc: 'Earn recognized qualifications from leading institutions.' },
        { title: 'Short Courses', desc: 'Quickly master new skills with our intensive short programs.' },
        { title: 'Expert Instruction', desc: 'Learn directly from industry leaders and professional creators.' },
        { title: '1.5k+ Video Lessons', desc: 'Access an extensive library of high-quality learning materials.' }
      ]
    },
    courses: {
      pill: 'Top Categories',
      title: 'Our Popular <span class="text-primary">Courses</span>',
      subtitle: 'Discover the highest rated content from our community of world-class creators and hosts.',
      items: [
        { title: 'Web Design & Development', category: 'Coding', price: '$563.00', students: '12.5k', instructor: 'John Doe' },
        { title: 'Wireframing & Prototyping', category: 'UI/UX Design', price: '$153.00', students: '8.2k', instructor: 'John Doe' },
        { title: 'Python for Data Science', category: 'Data Science', price: '$432.00', students: '15.1k', instructor: 'John Doe' }
      ]
    },
    cta: {
      title: 'If You Are A Certified <span class="text-white/60">Teacher</span> Then Become An <span class="underline decoration-8 underline-offset-[12px]">Instructor</span>',
      subtitle: 'Join our elite team of educators and share your knowledge with millions of eager students worldwide.',
      btnText: 'Get Started Today'
    },
    testimonials: {
      pill: 'Testimonials',
      title: 'Student <span class="text-primary">Success Stories</span>',
      items: [
        { name: 'Alice Williams', role: 'Web Developer', comment: "The quality of instruction here is unparalleled. I've transformed my career through these courses and the supportive community." },
        { name: 'Alice Williams', role: 'Web Developer', comment: "The quality of instruction here is unparalleled. I've transformed my career through these courses and the supportive community." },
        { name: 'Alice Williams', role: 'Web Developer', comment: "The quality of instruction here is unparalleled. I've transformed my career through these courses and the supportive community." }
      ]
    }
  };

  const content = {
    hero: { ...defaultContent.hero, ...settings.hero },
    logos: { ...defaultContent.logos, ...settings.logos },
    benefits: { ...defaultContent.benefits, ...settings.benefits },
    courses: { ...defaultContent.courses, ...settings.courses },
    cta: { ...defaultContent.cta, ...settings.cta },
    testimonials: { ...defaultContent.testimonials, ...settings.testimonials }
  };

  if (loading) return <PageSkeleton />;

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <FadeIn direction="none" delay={0}>
        <section className="relative overflow-hidden pt-15 pb-24 lg:pt-28 lg:pb-36 bg-background">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-16 items-center">
            <div className="z-10">
              <FadeIn direction="up" delay={0.1}>
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-8">
                  {content.hero.pill}
                </div>
              </FadeIn>
              <FadeIn direction="up" delay={0.2}>
                <h1
                  className="text-5xl md:text-7xl font-black text-text-primary leading-tight mb-8 tracking-tighter"
                  dangerouslySetInnerHTML={{ __html: content.hero.title }}
                />
              </FadeIn>
              <FadeIn direction="up" delay={0.3}>
                <p className="text-xl text-text-secondary mb-12 max-w-xl leading-relaxed">
                  {content.hero.subtitle}
                </p>
              </FadeIn>
              <FadeIn direction="up" delay={0.4}>
                <div className="flex flex-col sm:flex-row gap-6">
                  <Link to="/contact">
                    <Button className="w-full sm:w-auto h-16 px-10 text-lg">{content.hero.ctaText}</Button>
                  </Link>
                  <a href={content.hero.watchDemoUrl} className="flex items-center gap-4 cursor-pointer group">
                    <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center transition-transform group-hover:scale-110 border border-gray-100">
                      <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.333-5.89a1.5 1.5 0 000-2.538L6.3 2.841z" />
                      </svg>
                    </div>
                    <span className="font-bold text-text-primary underline decoration-2 underline-offset-4">Watch Demo</span>
                  </a>
                </div>
              </FadeIn>
            </div>

            <div className="relative">
              <FadeIn direction="left" delay={0.3}>
                <div className="relative z-10 w-full max-w-2xl mx-auto">
                  <div className="rounded-[3rem] overflow-hidden bg-primary/5 p-4 border border-primary/10 min-h-[500px] flex items-center justify-center">
                    <img
                      src={content.hero.image}
                      alt="Hero"
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-[700px] rounded-[2.5rem] shadow-2xl transition-transform hover:scale-[1.02] duration-700"
                      onLoad={(e) => e.target.classList.add('opacity-100')}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop';
                      }}
                    />
                  </div>

                  {/* Floating Cards */}
                  <div className="absolute -top-8 -right-8 ui-floating-card animate-bounce-slow">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">{content.hero.card1Value}</div>
                      <div>
                        <div className="text-[10px] text-text-secondary uppercase font-bold tracking-wider">{content.hero.card1Label}</div>
                        <div className="text-sm font-black text-text-primary">Global Reach</div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute top-1/2 -left-12 ui-floating-card animate-float">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-[10px] text-text-secondary uppercase font-bold tracking-wider">{content.hero.card2Label}</div>
                        <div className="text-sm font-black text-text-primary">{content.hero.card2Value} Monthly</div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Background Decorations */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-[120px] -z-10" />
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Logo Cloud Section */}
      <section className="py-12 bg-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap justify-center items-center gap-x-16 gap-y-8 text-white/60">
          {content.logos.list.map((logo, i) => (
            <span key={i} className="text-2xl font-black italic tracking-tighter hover:text-white transition-colors cursor-pointer uppercase">{logo}</span>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="ui-section">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Dynamic Interactive Image Display */}
          <div className="relative aspect-square md:aspect-[4/3] lg:aspect-[4/4.5] bg-gray-50 rounded-[3rem] flex items-center justify-center overflow-hidden border border-gray-100 shadow-2xl transition-all duration-700">
            {[content.benefits.image1, content.benefits.image2, content.benefits.image3, content.benefits.image4].map((imgUrl, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${activeBenefit === idx ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'}`}
              >
                {imgUrl ? (
                  <img src={imgUrl} alt={`Benefit ${idx + 1}`} className="w-full h-full object-contain object-center" />
                ) : (
                  <div className="w-full h-full bg-primary/10 flex items-center justify-center font-black text-primary text-4xl">
                    Image {idx + 1}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div>
            <div className="ui-pill">{content.benefits.pill}</div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary leading-tight mb-12 tracking-tight"
              dangerouslySetInnerHTML={{ __html: content.benefits.title }}
            />
            <div className="space-y-4">
              {content.benefits.items.map((benefit, i) => (
                <div
                  key={i}
                  onMouseEnter={() => setActiveBenefit(i)}
                  className={`flex gap-6 group cursor-pointer p-6 rounded-3xl transition-all duration-500 border-2 ${activeBenefit === i ? 'bg-white border-primary/20 shadow-[0_12px_40px_rgb(0,0,0,0.08)] scale-[1.02]' : 'border-transparent hover:bg-gray-50/50'}`}
                >
                  <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center transition-all duration-500 ${activeBenefit === i ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white text-gray-400 shadow-sm group-hover:text-primary border border-gray-100'}`}>
                    <svg className="w-6 h-6 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={activeBenefit === i ? 3 : 2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={`text-xl font-black tracking-tight mb-2 transition-colors duration-500 ${activeBenefit === i ? 'text-primary' : 'text-text-primary group-hover:text-primary/70'}`}>{benefit.title}</h3>
                    <p className={`text-text-secondary leading-relaxed text-sm md:text-base transition-opacity duration-500 ${activeBenefit === i ? 'opacity-100' : 'opacity-70'}`}>{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses/Hosts Section */}
      <section className="ui-section bg-surface/50">
        <div className="ui-section-header">
          <div className="ui-pill">{content.courses.pill}</div>
          <h2
            className="ui-heading"
            dangerouslySetInnerHTML={{ __html: content.courses.title }}
          />
          <p className="ui-subtext">{content.courses.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {(content.courses.items || []).map((course, i) => (
            <div key={i} className="ui-card group">
              <div className="aspect-video bg-gray-100 rounded-[1.5rem] mb-6 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                {course.image ? (
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-black text-gray-400">Course Preview</div>
                )}
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase">{course.category}</span>
                <span className="text-primary font-black text-lg">{course.price}</span>
              </div>
              <h3 className="text-2xl font-black text-text-primary mb-6 group-hover:text-primary transition-colors tracking-tight">{course.title}</h3>
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                    {course.instructorImage && <img src={course.instructorImage} alt={course.instructor} className="w-full h-full object-cover" />}
                  </div>
                  <span className="text-sm font-bold text-text-primary">{course.instructor || 'John Doe'}</span>
                </div>
                <span className="text-sm text-center text-text-secondary font-bold">{course.students} <br /> Active Hosts</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="ui-section">
        <div className="bg-primary rounded-[3.5rem] p-12 lg:p-24 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 -mr-20" />
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2
                className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight"
                dangerouslySetInnerHTML={{ __html: content.cta.title }}
              />
              <p className="text-xl text-white/80 mb-12 max-w-xl leading-relaxed">
                {content.cta.subtitle}
              </p>
              <Button className="bg-white !text-primary h-16 px-10 text-lg hover:bg-white/90">{content.cta.btnText}</Button>
            </div>
            <div className="relative flex justify-center">
              <div className="w-full max-w-lg aspect-[4/3] rounded-[2.5rem] border-8 border-white/20 flex items-center justify-center bg-white/10 backdrop-blur-sm overflow-hidden p-4 shadow-2xl">
                {content.cta.image ? <img src={content.cta.image} alt="User" className="w-full h-full object-cover rounded-[1.5rem]" /> : <div className="w-full h-full rounded-[1.5rem] bg-white/20 flex items-center justify-center font-black text-6xl text-white/40">IMAGE</div>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="ui-section">
        <div className="ui-section-header">
          <div className="ui-pill">{content.testimonials.pill}</div>
          <h2
            className="ui-heading"
            dangerouslySetInnerHTML={{ __html: content.testimonials.title }}
          />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {content.testimonials.items.map((testimonial, i) => (
            <div key={i} className="ui-card !rounded-3xl border-none shadow-xl">
              <p className="text-text-secondary italic mb-8 text-lg">"{testimonial.comment}"</p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gray-200" />
                <div>
                  <div className="font-black text-text-primary tracking-tight">{testimonial.name}</div>
                  <div className="text-sm text-text-secondary font-bold">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
