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
  },

  menu: {
    items: [
      { label: 'Home', path: '/#home' },
      { label: 'Agency', path: '/#agency' },
      { label: 'Apps', path: '/apps' },
      { label: 'About', path: '/#about' },
      { label: 'Contact us', path: '/#contact' },
    ],
  },

  hero: {
    line1: 'Join MN Live',
    line2: 'Agency',
    buttonText: 'MN AGENCY LINK',
    buttonLink: '',
    text: 'Connect with anyone, anywhere, anytime. Go live, share your talent and earn, with MN Agency by your side.',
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
    ],
  },

  pages: {
    items: [],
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
    text: 'MN Agency is a live-streaming agency owned by Akram. We bring together people who love to talk, sing, play and entertain, and help them turn it into a real income. We help every host and agent go live with confidence, grow their fans and get paid fairly, in a safe and friendly community.',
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
