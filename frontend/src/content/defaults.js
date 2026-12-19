// Default website content.
//
// Every key here is a "content section" the admin can edit in
// Admin → Site content. What the admin saves is stored in the backend
// settings collection under the same key and blended over these
// defaults (empty fields fall back to the text below).

const defaults = {
  global: {
    name1: 'MN',
    name2: 'Agency',
    owner: 'Akram',
    ownerTitle: 'Owner, MN Agency',
    ownerPhoto: '',
    whatsapp: '',
    email: '',
    address: '',
    supportHours: 'Every day, 10 AM to 10 PM',
  },

  nav: {
    ctaText: 'Join now',
    ctaLink: '/contact',
    showSignIn: true,
    items: [
      { label: 'Home', path: '/' },
      { label: 'Hosts', path: '/hosts' },
      { label: 'Services', path: '/services' },
      { label: 'Recharge', path: '/recharge' },
      { label: 'About', path: '/about' },
      { label: 'Meetup', path: '/meetup' },
      { label: 'Contact', path: '/contact' },
    ],
  },

  footer: {
    about:
      'MN Agency is a live-streaming agency for hosts and agents. We help you go live, grow your fans and get paid fairly.',
    copyright: 'MN Agency. All rights reserved.',
    links: [
      { label: 'Career', path: '/career' },
      { label: 'Help & Support', path: '/help-support' },
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Terms & Conditions', path: '/terms-conditions' },
    ],
    socials: [
      { name: 'Facebook', url: '' },
      { name: 'Instagram', url: '' },
      { name: 'YouTube', url: '' },
      { name: 'TikTok', url: '' },
    ],
  },

  page_home: {
    heroPill: 'Live-streaming host agency',
    heroTitle: 'Become a live host with MN Agency',
    heroSubtitle:
      'We help new and experienced hosts start streaming, reach their targets and get paid on time. Agents who build their own team earn commission on everything their hosts and sub-agents bring in.',
    heroCta: 'Join MN Agency',
    heroImage: '',
    showBenefits: true,
    benefitsTitle: 'Why hosts join MN Agency',
    benefitsSubtitle: 'Everything you need to turn your live streams into a steady income.',
    benefits: [
      { title: 'Fixed salary packages', desc: 'Top hosts can qualify for a fixed monthly salary on top of their gifts and rewards.' },
      { title: 'Withdraw by yourself', desc: 'Cash out your earnings through your local bank, e-wallet or other supported payment methods.' },
      { title: 'Lots of rewards', desc: 'Free target rewards, events and bonuses make it easier to earn more every week.' },
      { title: 'High agent commission', desc: 'Agents earn commission on the total income of the hosts and sub-agents in their team.' },
    ],
    showFormats: true,
    formatsTitle: 'Discover what you can host',
    formatsSubtitle: 'Pick the format that suits you. Many of our hosts mix all three in one week.',
    formats: [
      { name: 'Live Stream', text: 'Go live on your own. Chat with fans, sing, talk or share your day, and receive gifts that turn into earnings.' },
      { name: 'Party Room', text: 'Host a voice and video room with up to nine guests. Great for music nights, games and making new friends.' },
      { name: 'PK Show', text: 'Challenge another host to a timed gift battle. Fans cheer with gifts and the winner gets bonus rewards.' },
    ],
    showStats: false,
    stats: [
      { value: '', label: 'Active hosts' },
      { value: '', label: 'Agents in our team' },
      { value: '', label: 'Countries' },
    ],
    showSteps: true,
    stepsTitle: 'Start in three steps',
    steps: [
      { title: 'Apply', text: 'Fill in the contact form or message us on WhatsApp with your name and app ID.' },
      { title: 'Get set up', text: 'Our team adds you to MN Agency, explains the targets and gives you streaming tips.' },
      { title: 'Go live and earn', text: 'Stream on your own schedule, hit your targets and withdraw your earnings.' },
    ],
    showAbout: true,
    aboutTitle: 'About MN Agency',
    aboutText:
      'MN Agency is a live-streaming agency for hosts and agents. We bring people together who love to talk, sing, play games and entertain, and we give them the support to make it a real income. Whether you are going live for the first time or already have fans, we help you grow, stay safe and get paid fairly.',
    aboutTags: [
      { text: 'Hosts and agents welcome' },
      { text: 'Support in your language' },
      { text: 'Help every day of the week' },
    ],
    showContact: true,
    contactTitle: 'Contact us',
    contactText: 'Ready to start? Send us your details and we will get back to you on WhatsApp.',
  },

  page_about: {
    pill: 'Our story',
    title: 'About MN Agency',
    subtitle: 'A live-streaming agency that looks after its hosts and agents like family.',
    story:
      'MN Agency was started to give live hosts the support they deserve: clear targets, fair pay and someone to call when they need help. We work with live-streaming apps to bring new hosts on board, train them and help them grow.\n\nToday we look after hosts and agents across many countries, and every one of them can reach the team directly.',
    image: '',
    cards: [
      { title: 'Our mission', text: 'Give every host the tools, training and support to turn their talent into a steady income.' },
      { title: 'Our vision', text: 'Be the agency hosts trust most, known for fair pay, honest advice and fast support.' },
    ],
    valuesTitle: 'What we stand for',
    values: [
      { title: 'Fair pay', text: 'Clear targets and on-time payouts, with no hidden cuts.' },
      { title: 'Real support', text: 'A real person to talk to, in your language, every day of the week.' },
      { title: 'Safety first', text: 'We help hosts stay safe online and follow every app rule.' },
      { title: 'Grow together', text: 'Tips, events and training to help you reach your next level.' },
    ],
    ownerTitle: 'Meet the owner',
    ownerText: 'Akram runs MN Agency and looks after every host personally. If you have a question, you can message him directly on WhatsApp.',
  },

  page_hosts: {
    pill: 'Our talent',
    title: 'Meet our hosts',
    subtitle: 'Some of the most active and loved broadcasters in the MN Agency family.',
    emptyText: 'Our hosts will appear here soon.',
    ctaTitle: 'Want to be one of them?',
    ctaText: 'Join MN Agency and start your live-streaming journey today.',
    ctaButton: 'Become a host',
  },

  page_services: {
    pill: 'Platforms',
    title: 'Our services',
    subtitle: 'Join the top live-streaming apps through our official agency links.',
    emptyText: 'Our partner apps will appear here soon.',
    joinText: 'Join now',
    howTitle: 'How to join through MN Agency',
    how: [
      { title: 'Pick an app', text: 'Choose one of the apps above and tap Join now.' },
      { title: 'Use our agency ID', text: 'When the app asks for an agency, enter the MN Agency ID shown on the card.' },
      { title: 'Message us', text: 'Send us your app user ID on WhatsApp so we can welcome you.' },
    ],
  },

  page_recharge: {
    pill: 'Coins',
    title: 'Recharge coins',
    subtitle: 'Buy coins for your favourite apps at the best price, delivered by our official coin sellers.',
    emptyText: 'Recharge plans will appear here soon.',
    currency: '$',
    buyText: 'Buy on WhatsApp',
    note: 'Tap a plan to send us your order on WhatsApp. Coins are sent after payment is confirmed.',
  },

  page_meetups: {
    pill: 'Events',
    title: 'Meetups and events',
    subtitle: 'Meet other hosts and agents, learn new skills and celebrate together.',
    emptyText: 'No events yet. Check back soon.',
  },

  page_contact: {
    pill: 'Contact',
    title: 'Get in touch',
    subtitle: 'Questions about joining, recharging or your account? Send us a message.',
    formTitle: 'Send us a message',
    successText: 'Message sent. We will get back to you soon.',
    sideTitle: 'Other ways to reach us',
  },

  career: {
    hero: {
      pill: 'Join the team',
      title: 'Work with MN Agency',
      subtitle: 'Help hosts grow, run events and build the agency with us.',
    },
    perksHeader: { title: 'Why work with us' },
    perks: [
      { title: 'Work from anywhere', desc: 'Most roles are remote, so you can work from home.' },
      { title: 'Good pay', desc: 'Fair pay with bonuses when the team does well.' },
      { title: 'Grow fast', desc: 'Learn the live-streaming business from the inside.' },
      { title: 'Friendly team', desc: 'Work with people who love what they do.' },
    ],
    jobsHeader: { title: 'Open positions' },
    jobs: [
      { title: 'Host manager', department: 'Operations', location: 'Remote', type: 'Full time', description: 'Look after a team of hosts, help them reach their targets and answer their questions.' },
      { title: 'Recruiter', department: 'Growth', location: 'Remote', type: 'Part time', description: 'Find and welcome new hosts and agents to MN Agency.' },
    ],
    emptyText: 'There are no open positions right now. Send us a message and we will keep you in mind.',
  },

  page_help: {
    pill: 'Support',
    title: 'Help and support',
    subtitle: 'Answers to common questions, and how to reach our team.',
    cards: [
      { title: 'Contact us', text: 'Send us a message and our team will reply as soon as possible.', link: '/contact', linkText: 'Go to contact page' },
      { title: 'Join a meetup', text: 'Meet other hosts and agents at our community events.', link: '/meetup', linkText: 'See events' },
      { title: 'Work with us', text: 'See open positions at MN Agency.', link: '/career', linkText: 'See openings' },
    ],
    faqTitle: 'Frequently asked questions',
    faqs: [
      { q: 'How do I join MN Agency as a host?', a: 'Fill in the contact form or message us on WhatsApp with your name and app user ID. Our team will add you and explain the next steps.' },
      { q: 'How do I become an agent?', a: 'Tell us you want to join as an agent. We will explain how commission works and help you build your own team of hosts.' },
      { q: 'How do I get paid?', a: 'Hosts withdraw their earnings through the app, using a local bank, e-wallet or other supported payment methods.' },
      { q: 'How do I buy coins?', a: 'Go to the Recharge page, pick a plan and send us your order on WhatsApp.' },
      { q: 'Can I leave the agency?', a: 'Yes. Talk to us and we will explain the steps for the app you use.' },
    ],
    bannerTitle: 'Still have questions?',
    bannerText: 'Our team is happy to help. Message us and we will reply as soon as we can.',
  },

  page_privacy: {
    title: 'Privacy policy',
    updated: '',
    intro: 'This policy explains what information MN Agency collects, how we use it and the choices you have.',
    sections: [
      { title: 'Information we collect', body: 'We only collect what we need to work with you:\n- Your name, phone number and email when you contact us or apply.\n- Your app user ID, so we can add you to the agency.\n- Messages you send us.' },
      { title: 'How we use it', body: '- To reply to you and add you to the agency.\n- To manage your account, targets and payouts with the app.\n- To tell you about events and offers, only if you agree.' },
      { title: 'Sharing', body: 'We do not sell your information. We only share it with the live-streaming app you join, or when the law requires it.' },
      { title: 'Keeping it safe', body: 'We keep your information private and only let our team see what they need to help you.' },
      { title: 'Your choices', body: 'You can ask us at any time to see, change or delete the information we hold about you.' },
      { title: 'Children', body: 'MN Agency only works with people aged 18 and over. We do not knowingly collect information from children.' },
      { title: 'Contact', body: 'Questions about this policy? Contact us through the Contact page.' },
    ],
  },

  page_terms: {
    title: 'Terms and conditions',
    updated: '',
    intro: 'Please read these terms before joining or using MN Agency. By joining, you agree to them.',
    sections: [
      { title: 'Who can join', body: 'You must be 18 or older to join MN Agency as a host or agent.' },
      { title: 'Following the app rules', body: 'Hosts and agents must follow the rules of the live-streaming app they use. Breaking them can lead to removal from the agency.' },
      { title: 'Earnings', body: 'Salaries, rewards and commissions depend on the app policy and your targets. We will explain the terms that apply to you before you start.' },
      { title: 'Content', body: '- Stream only content that is legal and respectful.\n- No content that harms or sexualises children. We report it to the app and the authorities.\n- No harassment, bullying or hate.' },
      { title: 'Coin purchases', body: 'Coins are delivered after payment is confirmed. Contact us straight away if there is a problem with an order.' },
      { title: 'Leaving the agency', body: 'You can ask to leave at any time. We will explain the steps for your app.' },
      { title: 'Changes', body: 'We may update these terms. The latest version is always on this page.' },
    ],
  },
};

export default defaults;
