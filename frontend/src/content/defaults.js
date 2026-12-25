// Default website content.
//
// Each key is one part of the website that the admin can edit in
// Admin → Site content. What the admin saves is stored in the backend
// settings collection under the same key and blended over these defaults
// (an empty field falls back to the text below).

const defaults = {
  global: {
    name: 'MN Agency',
    owner: 'Akram',
    whatsapp: '',
    email: '',
    address: '',
    logo: '',
    showWhatsAppButton: true,
  },

  menu: {
    items: [
      { label: 'Home', path: '/#home' },
      { label: 'Agency', path: '/#agency' },
      { label: 'Apps', path: '/apps' },
      { label: 'Blog', path: '/blog' },
      { label: 'About', path: '/#about' },
      { label: 'Contact us', path: '/#contact' },
    ],
  },

  hero: {
    line1: 'Welcome to',
    line2: 'MN Agency',
    buttonText: 'MN AGENCY LINK',
    buttonLink: '',
    text: 'Welcome to MN Agency, your partner in social live streaming. We provide application hosting agent services for live broadcasting, entertainment and influencer marketing. We help media companies and brands champion their messages through promotion on live-streaming platforms.',
    downloadText: 'Download the latest version of the app',
    downloads: [
      { type: 'apple', label: 'App Store', url: '' },
      { type: 'google', label: 'Google Play', url: '' },
      { type: 'apk', label: 'APK Download', url: '' },
    ],
    phoneLeft: '',
    phoneCenter: '',
    phoneRight: '',
  },

  agency: {
    title: 'Become an Agency',
    cards: [
      { title: 'Fixed salary package', text: 'MN Agency offers a fixed salary package to its top hosts.' },
      { title: 'Self withdrawal', text: 'Hosts can withdraw their salary by themselves through local bank, e-wallet and other supported methods.' },
      { title: 'Multiple rewards', text: 'There are many free target rewards that help hosts earn more, easily.' },
      { title: 'High commission', text: 'Agents earn commission on the total income of their hosts and sub-agents.' },
    ],
    showButton: true,
  },

  apps: {
    title: 'Our Apps',
    text: 'MN Agency brings hosts and agents to these live-streaming apps. Pick an app to see how to join it with us.',
    showOnHome: true,
    showStrip: true,
    stripLabel: 'Apps we work with',
    items: [
      {
        name: 'Tikko',
        slug: 'tikko',
        logo: '',
        tagline: 'Go live, chat, host party rooms and play PK shows. Join Tikko as a host or agent with MN Agency.',
        buttonText: 'Join Tikko agency',
        agencyLink: '',
        agencyId: '',
        appStore: '',
        googlePlay: '',
        apk: '',
        screenshot: '',
        about: 'Tikko is a social live-streaming app where people go live, chat with fans, host party rooms and challenge other hosts in PK shows.\n\nMN Agency helps new hosts and agents join Tikko, set up their profile, learn the targets and start earning, with our team supporting you every day.',
        benefitsTitle: 'Why join Tikko with MN Agency',
        benefits: [
          { title: 'Fixed salary package', text: 'Top hosts can get a fixed salary package.' },
          { title: 'Self withdrawal', text: 'Withdraw your earnings by yourself through local bank, e-wallet and other supported methods.' },
          { title: 'Multiple rewards', text: 'Free target rewards help hosts earn more, easily.' },
          { title: 'High commission', text: 'Agents earn commission on the income of their hosts and sub-agents.' },
        ],
        stepsTitle: 'How to join',
        steps: [
          { title: 'Download Tikko', text: 'Install the app and create your account.' },
          { title: 'Use our agency link', text: 'Tap the agency link or enter the MN Agency ID in the app.' },
          { title: 'Message us', text: 'Send us your Tikko user ID on WhatsApp so we can welcome you.' },
        ],
      },
      {
        name: 'Trendo',
        slug: 'trendo',
        logo: '',
        tagline: 'Join Trendo as a host or agent with MN Agency.',
        buttonText: 'Join Trendo agency',
        agencyLink: '',
        agencyId: '',
        appStore: '',
        googlePlay: '',
        apk: '',
        screenshot: '',
        about: 'MN Agency helps hosts and agents join Trendo, set up their profile, learn the targets and start earning, with our team supporting you every day.',
        benefitsTitle: '',
        benefits: [],
        stepsTitle: '',
        steps: [],
      },
      {
        name: 'Chamet',
        slug: 'chamet',
        logo: '',
        tagline: 'Join Chamet as a host or agent with MN Agency.',
        buttonText: 'Join Chamet agency',
        agencyLink: '',
        agencyId: '',
        appStore: '',
        googlePlay: '',
        apk: '',
        screenshot: '',
        about: 'MN Agency helps hosts and agents join Chamet, set up their profile, learn the targets and start earning, with our team supporting you every day.',
        benefitsTitle: '',
        benefits: [],
        stepsTitle: '',
        steps: [],
      },
      {
        name: 'Hiclib',
        slug: 'hiclib',
        logo: '',
        tagline: 'Join Hiclib as a host or agent with MN Agency.',
        buttonText: 'Join Hiclib agency',
        agencyLink: '',
        agencyId: '',
        appStore: '',
        googlePlay: '',
        apk: '',
        screenshot: '',
        about: 'MN Agency helps hosts and agents join Hiclib, set up their profile, learn the targets and start earning, with our team supporting you every day.',
        benefitsTitle: '',
        benefits: [],
        stepsTitle: '',
        steps: [],
      },
      {
        name: 'Taal Mill',
        slug: 'taal-mill',
        logo: '',
        tagline: 'Join Taal Mill as a host or agent with MN Agency.',
        buttonText: 'Join Taal Mill agency',
        agencyLink: '',
        agencyId: '',
        appStore: '',
        googlePlay: '',
        apk: '',
        screenshot: '',
        about: 'MN Agency helps hosts and agents join Taal Mill, set up their profile, learn the targets and start earning, with our team supporting you every day.',
        benefitsTitle: '',
        benefits: [],
        stepsTitle: '',
        steps: [],
      },
    ],
  },

  special: {
    show: true,
    title: 'What makes us special',
    text: '',
    items: [
      { icon: 'trophy', title: 'Experience', text: 'I have 8 years of experience in this industry. I can help you understand how to perform in live streams, so that you can earn money with my guidance without any problems.' },
      { icon: 'growth', title: 'Knowledge', text: 'We have managed social media strategies for companies from a wide range of industries. We know just how to connect you to your audience. We are available 24/7 to provide guidance and support.' },
    ],
  },

  blog: {
    title: 'Blog',
    text: 'News, tips and photos from MN Agency meet-ups and events.',
    showOnHome: true,
    posts: [
      { title: 'Trendo Meet-up', slug: 'trendo-meet-up', category: 'Meet-up', date: '', image: '', excerpt: 'Highlights from the Trendo meet-up with MN Agency hosts and agents.', body: '', photos: [] },
      { title: 'Eloelo Meet-up', slug: 'eloelo-meet-up', category: 'Meet-up', date: '', image: '', excerpt: 'Highlights from the Eloelo meet-up with MN Agency hosts and agents.', body: '', photos: [] },
    ],
  },

  pages: {
    items: [],
  },

  join: {
    show: true,
    title: 'Who can join',
    text: 'Whether you want to go live yourself or build a team, there is a place for you at MN Agency.',
    hostBadge: 'Hosts',
    hostTitle: 'Go live and earn',
    hostText: 'Love to talk, sing, dance or play games? Turn your talent into an income.',
    hostPoints: [
      { text: 'New hosts are welcome, we help you get started' },
      { text: 'Stream from home, on your own time' },
      { text: 'Salary packages and rewards for top hosts' },
      { text: 'Withdraw your earnings by yourself' },
    ],
    hostButton: 'Join as a host',
    hostLink: '',
    agentBadge: 'Agents',
    agentTitle: 'Build your team',
    agentText: 'Bring hosts to the agency and earn commission on what your team makes.',
    agentPoints: [
      { text: 'Earn commission on your team income' },
      { text: 'Add sub-agents and grow faster' },
      { text: 'Help from our team to find and train hosts' },
      { text: 'Support from MN Agency every day' },
    ],
    agentButton: 'Become an agent',
    agentLink: '',
  },

  services: {
    show: true,
    title: 'Our Services',
    text: 'Everything a host or agent needs, in one agency.',
    items: [
      { icon: 'mic', title: 'Host recruitment', text: 'We welcome new hosts and help them set up their profile on the app.' },
      { icon: 'training', title: 'Training and coaching', text: 'Tips on going live, talking to fans and reaching your targets.' },
      { icon: 'growth', title: 'Growth and promotion', text: 'Help to grow your fans with events, PK shows and better streams.' },
      { icon: 'wallet', title: 'Payouts and withdrawals', text: 'Help with salary, rewards and withdrawing your earnings.' },
      { icon: 'trophy', title: 'Events and rewards', text: 'Take part in agency events, target rewards and PK battles.' },
      { icon: 'support', title: 'Daily support', text: 'A team you can message on WhatsApp whenever you need help.' },
    ],
  },

  steps: {
    show: true,
    title: 'How it works',
    text: '',
    items: [
      { title: 'Contact us', text: 'Message us on WhatsApp or tap the agency link.' },
      { title: 'Pick your app', text: 'Choose the app you want to stream on, like Tikko.' },
      { title: 'Get set up', text: 'We add you to the agency and explain the targets.' },
      { title: 'Go live and earn', text: 'Stream on your own time, hit targets and withdraw.' },
    ],
  },

  hosts: {
    show: true,
    title: 'Our Top Hosts',
    text: 'Meet some of the hosts streaming with MN Agency.',
    items: [],
  },

  testimonials: {
    show: true,
    title: 'What our hosts say',
    text: '',
    items: [],
  },

  faq: {
    show: true,
    title: 'Questions & Answers',
    text: '',
    items: [
      { q: 'Who can join MN Agency?', a: 'Anyone aged 18 or older who wants to go live as a host, or build a team of hosts as an agent.' },
      { q: 'Do I need experience?', a: 'No. New hosts are welcome. Our team helps you set up your profile and learn how to go live.' },
      { q: 'Which apps do you work with?', a: 'Tikko and the other apps listed on our Apps page.' },
      { q: 'How do I get paid?', a: 'Salary, rewards and commission depend on the app policy and your targets. You withdraw through the methods the app supports, and we help you with every step.' },
      { q: 'How do I become an agent?', a: 'Tap "Become an agent" or message us on WhatsApp. We will explain how to build your team and earn commission.' },
      { q: 'How can I contact you?', a: 'Use the WhatsApp or email buttons in the Contact us section.' },
    ],
  },

  live: {
    title: 'Go Live Streaming & Chat',
    cards: [
      { name: 'Discover hosts', image: '' },
      { name: 'Live Stream', image: '' },
      { name: 'Party Room', image: '' },
      { name: 'PK Show', image: '' },
    ],
  },

  stats: {
    show: false,
    items: [
      { value: '', label: 'Hosts', text: '' },
      { value: '', label: 'Agents', text: '' },
      { value: '', label: 'Countries', text: '' },
    ],
  },

  about: {
    title: 'About us',
    text: 'Welcome to MN Agency, your partner in social live streaming. We provide application hosting agent services for live broadcasting, entertainment and influencer marketing. We help media companies and brands champion their messages through promotion on live-streaming platforms. MN Agency is owned and run by Akram, and we help every host and agent go live with confidence, grow their fans and get paid fairly.',
    image: '',
    showMap: true,
  },

  contact: {
    title: 'Contact us',
    text: 'Our support team is here for you every day to answer your questions.',
    photos: [{ image: '' }, { image: '' }, { image: '' }, { image: '' }],
    whatsappText: 'Inquire us',
    mailText: 'Mail us',
  },

  footer: {
    socials: [
      { name: 'Facebook', url: '' },
      { name: 'Instagram', url: '' },
      { name: 'LinkedIn', url: '' },
      { name: 'YouTube', url: '' },
    ],
    links: [
      { label: 'Terms & Conditions', path: '/terms-conditions' },
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Child Safety Policy', path: '/child-safety-policy' },
      { label: 'About MN Agency', path: '/#about' },
    ],
    copyright: 'MN Agency. All rights reserved.',
  },

  terms: {
    title: 'Terms & Conditions',
    updated: '',
    intro: 'Please read these terms before joining MN Agency. By joining, you agree to them.',
    sections: [
      { title: 'Who can join', body: 'You must be 18 or older to join MN Agency as a host or agent.' },
      { title: 'Following the app rules', body: 'Hosts and agents must follow the rules of the live-streaming app they use. Breaking them can lead to removal from the agency.' },
      { title: 'Earnings', body: 'Salaries, rewards and commissions depend on the app policy and your targets. We will explain the terms that apply to you before you start.' },
      { title: 'Content', body: '- Stream only content that is legal and respectful.\n- No content that harms or sexualises children. We report it to the app and the authorities.\n- No harassment, bullying or hate.' },
      { title: 'Leaving the agency', body: 'You can ask to leave at any time. We will explain the steps for your app.' },
      { title: 'Changes', body: 'We may update these terms. The latest version is always on this page.' },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    updated: '',
    intro: 'This policy explains what information MN Agency collects, how we use it and the choices you have.',
    sections: [
      { title: 'Information we collect', body: 'We only collect what we need to work with you:\n- Your name, phone number and email when you contact us.\n- Your app user ID, so we can add you to the agency.\n- Messages you send us.' },
      { title: 'How we use it', body: '- To reply to you and add you to the agency.\n- To manage your targets and payouts with the app.\n- To tell you about events and offers, only if you agree.' },
      { title: 'Sharing', body: 'We do not sell your information. We only share it with the live-streaming app you join, or when the law requires it.' },
      { title: 'Keeping it safe', body: 'We keep your information private and only let our team see what they need to help you.' },
      { title: 'Your choices', body: 'You can ask us at any time to see, change or delete the information we hold about you.' },
      { title: 'Contact', body: 'Questions about this policy? Reach us through the Contact us section of this website.' },
    ],
  },

  child_safety: {
    title: 'Child Safety Policy',
    updated: '',
    intro: 'MN Agency has zero tolerance for child sexual abuse and exploitation. This policy explains how we keep children safe.',
    sections: [
      { title: 'Age limit', body: 'Only people aged 18 or older can join MN Agency as a host or agent. We check age before anyone joins and remove anyone found to be under 18.' },
      { title: 'What is not allowed', body: '- Any content that sexualises, abuses or exploits children.\n- Contacting, grooming or asking a child for pictures or personal details.\n- Sharing or linking to such content anywhere.' },
      { title: 'What we do', body: '- We remove anyone who breaks this policy from the agency straight away.\n- We report it to the live-streaming app and to the police or other authorities.\n- We train our hosts and agents on these rules.' },
      { title: 'How to report', body: 'If you see anything that puts a child at risk, contact us straight away through the Contact us section. You can also report it inside the app and to your local police.' },
    ],
  },
};

export default defaults;
