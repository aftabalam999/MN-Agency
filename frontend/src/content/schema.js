// What the admin can edit in Admin → Site content.
//
// Each section maps to a key in content/defaults.js. Field types:
//   text, textarea, image, toggle, link (inside page or https://…),
//   list (repeatable items with their own fields), group (nested object).
// To make a new part of the site editable: add its defaults in
// content/defaults.js, add its fields here, and read it with useContent().

const schema = [
  {
    key: 'global',
    title: 'Brand and contact',
    group: 'Whole site',
    path: '/',
    help: 'Agency name, owner and contact details used across every page.',
    fields: [
      { name: 'name1', label: 'Brand name, first part', type: 'text', hint: 'Shown in the logo badge, e.g. MN' },
      { name: 'name2', label: 'Brand name, second part', type: 'text', hint: 'e.g. Agency' },
      { name: 'owner', label: 'Owner name', type: 'text' },
      { name: 'ownerTitle', label: 'Owner title', type: 'text' },
      { name: 'ownerPhoto', label: 'Owner photo', type: 'image' },
      { name: 'whatsapp', label: 'WhatsApp number', type: 'text', hint: 'With country code, e.g. +91 98765 43210. Used for every WhatsApp button.' },
      { name: 'email', label: 'Email', type: 'text' },
      { name: 'address', label: 'Address (optional)', type: 'text' },
      { name: 'supportHours', label: 'Support hours', type: 'text' },
    ],
  },
  {
    key: 'nav',
    title: 'Top menu',
    group: 'Whole site',
    path: '/',
    help: 'Links in the menu bar at the top of every page. Add a custom page here with its link, e.g. /p/offers.',
    fields: [
      { name: 'items', label: 'Menu links', type: 'list', itemLabel: 'label', fields: [
        { name: 'label', label: 'Text', type: 'text' },
        { name: 'path', label: 'Link', type: 'link' },
      ] },
      { name: 'ctaText', label: 'Button text', type: 'text', hint: 'Leave empty to hide the button' },
      { name: 'ctaLink', label: 'Button link', type: 'link' },
      { name: 'showSignIn', label: 'Show "Sign in" link', type: 'toggle' },
    ],
  },
  {
    key: 'footer',
    title: 'Footer',
    group: 'Whole site',
    path: '/',
    fields: [
      { name: 'about', label: 'About text', type: 'textarea' },
      { name: 'links', label: 'Footer links', type: 'list', itemLabel: 'label', fields: [
        { name: 'label', label: 'Text', type: 'text' },
        { name: 'path', label: 'Link', type: 'link' },
      ] },
      { name: 'socials', label: 'Social media', type: 'list', itemLabel: 'name', hint: 'Facebook, Instagram, YouTube, TikTok, X, Telegram and LinkedIn get their own icon. Only items with a link are shown.', fields: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'url', label: 'Link', type: 'text' },
      ] },
      { name: 'copyright', label: 'Copyright line', type: 'text' },
    ],
  },

  {
    key: 'page_home',
    title: 'Home page',
    group: 'Pages',
    path: '/',
    fields: [
      { type: 'heading', label: 'Top of the page' },
      { name: 'heroPill', label: 'Small label', type: 'text' },
      { name: 'heroTitle', label: 'Main title', type: 'text' },
      { name: 'heroSubtitle', label: 'Text under the title', type: 'textarea' },
      { name: 'heroCta', label: 'Button text', type: 'text' },
      { name: 'heroImage', label: 'Phone screen picture (optional)', type: 'image', hint: 'A tall screenshot. Leave empty for the drawn live-stream screen.' },

      { type: 'heading', label: 'Numbers band' },
      { name: 'showStats', label: 'Show the numbers band', type: 'toggle' },
      { name: 'stats', label: 'Numbers', type: 'list', itemLabel: 'label', hint: 'Only show real numbers.', fields: [
        { name: 'value', label: 'Number', type: 'text', hint: 'e.g. 500+' },
        { name: 'label', label: 'Label', type: 'text' },
      ] },

      { type: 'heading', label: 'Benefits' },
      { name: 'showBenefits', label: 'Show this section', type: 'toggle' },
      { name: 'benefitsTitle', label: 'Title', type: 'text' },
      { name: 'benefitsSubtitle', label: 'Text', type: 'text' },
      { name: 'benefits', label: 'Benefit cards', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'desc', label: 'Text', type: 'textarea' },
        { name: 'image', label: 'Icon picture (optional)', type: 'image' },
      ] },

      { type: 'heading', label: 'What you can host' },
      { name: 'showFormats', label: 'Show this section', type: 'toggle' },
      { name: 'formatsTitle', label: 'Title', type: 'text' },
      { name: 'formatsSubtitle', label: 'Text', type: 'text' },
      { name: 'formats', label: 'Tabs', type: 'list', itemLabel: 'name', fields: [
        { name: 'name', label: 'Tab name', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
        { name: 'image', label: 'Phone screen picture (optional)', type: 'image' },
      ] },

      { type: 'heading', label: 'Steps' },
      { name: 'showSteps', label: 'Show this section', type: 'toggle' },
      { name: 'stepsTitle', label: 'Title', type: 'text' },
      { name: 'steps', label: 'Steps', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
      ] },

      { type: 'heading', label: 'About' },
      { name: 'showAbout', label: 'Show this section', type: 'toggle' },
      { name: 'aboutTitle', label: 'Title', type: 'text' },
      { name: 'aboutText', label: 'Text', type: 'textarea' },
      { name: 'aboutTags', label: 'Tags', type: 'list', itemLabel: 'text', fields: [
        { name: 'text', label: 'Tag', type: 'text' },
      ] },

      { type: 'heading', label: 'Contact' },
      { name: 'showContact', label: 'Show this section', type: 'toggle' },
      { name: 'contactTitle', label: 'Title', type: 'text' },
      { name: 'contactText', label: 'Text', type: 'textarea' },
    ],
  },
  {
    key: 'page_about',
    title: 'About page',
    group: 'Pages',
    path: '/about',
    fields: [
      { name: 'pill', label: 'Small label', type: 'text' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'subtitle', label: 'Text under the title', type: 'textarea' },
      { name: 'image', label: 'Top picture (optional)', type: 'image' },
      { name: 'story', label: 'Our story', type: 'textarea', rows: 8, hint: 'Leave a blank line between paragraphs. Start a line with "- " for a bullet.' },
      { name: 'cards', label: 'Cards next to the story', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
      ] },
      { name: 'valuesTitle', label: 'Values title', type: 'text' },
      { name: 'values', label: 'Values', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
      ] },
      { name: 'ownerTitle', label: 'Owner section title', type: 'text' },
      { name: 'ownerText', label: 'Owner section text', type: 'textarea' },
    ],
  },
  {
    key: 'page_hosts',
    title: 'Hosts page',
    group: 'Pages',
    path: '/hosts',
    help: 'The hosts themselves are added in Admin → Hosts.',
    fields: [
      { name: 'pill', label: 'Small label', type: 'text' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'subtitle', label: 'Text under the title', type: 'textarea' },
      { name: 'emptyText', label: 'Text when there are no hosts', type: 'text' },
      { name: 'ctaTitle', label: 'Bottom banner title', type: 'text' },
      { name: 'ctaText', label: 'Bottom banner text', type: 'text' },
      { name: 'ctaButton', label: 'Bottom banner button', type: 'text' },
    ],
  },
  {
    key: 'page_services',
    title: 'Services page',
    group: 'Pages',
    path: '/services',
    help: 'The apps themselves are added in Admin → Services.',
    fields: [
      { name: 'pill', label: 'Small label', type: 'text' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'subtitle', label: 'Text under the title', type: 'textarea' },
      { name: 'joinText', label: 'Join button text', type: 'text' },
      { name: 'emptyText', label: 'Text when there are no apps', type: 'text' },
      { name: 'howTitle', label: 'How-to title', type: 'text' },
      { name: 'how', label: 'How-to steps', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
      ] },
    ],
  },
  {
    key: 'page_recharge',
    title: 'Recharge page',
    group: 'Pages',
    path: '/recharge',
    help: 'The coin plans themselves are added in Admin → Recharge plans.',
    fields: [
      { name: 'pill', label: 'Small label', type: 'text' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'subtitle', label: 'Text under the title', type: 'textarea' },
      { name: 'note', label: 'Note above the plans', type: 'textarea' },
      { name: 'currency', label: 'Currency symbol', type: 'text', hint: 'e.g. $, ₹, Rs' },
      { name: 'buyText', label: 'Buy button text', type: 'text' },
      { name: 'emptyText', label: 'Text when there are no plans', type: 'text' },
    ],
  },
  {
    key: 'page_meetups',
    title: 'Meetups page',
    group: 'Pages',
    path: '/meetup',
    help: 'Events and event sections are added in Admin → Meetups.',
    fields: [
      { name: 'pill', label: 'Small label', type: 'text' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'subtitle', label: 'Text under the title', type: 'textarea' },
      { name: 'emptyText', label: 'Text when there are no events', type: 'text' },
    ],
  },
  {
    key: 'page_contact',
    title: 'Contact page',
    group: 'Pages',
    path: '/contact',
    help: 'Messages sent from this page appear in Admin → Messages.',
    fields: [
      { name: 'pill', label: 'Small label', type: 'text' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'subtitle', label: 'Text under the title', type: 'textarea' },
      { name: 'formTitle', label: 'Form title', type: 'text' },
      { name: 'successText', label: 'Message after sending', type: 'text' },
      { name: 'sideTitle', label: 'Title next to the form', type: 'text' },
    ],
  },
  {
    key: 'career',
    title: 'Career page',
    group: 'Pages',
    path: '/career',
    fields: [
      { name: 'hero', type: 'group', fields: [
        { name: 'pill', label: 'Small label', type: 'text' },
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'subtitle', label: 'Text under the title', type: 'textarea' },
      ] },
      { name: 'perksHeader', type: 'group', fields: [
        { name: 'title', label: 'Perks title', type: 'text' },
      ] },
      { name: 'perks', label: 'Perks', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'desc', label: 'Text', type: 'textarea' },
      ] },
      { name: 'jobsHeader', type: 'group', fields: [
        { name: 'title', label: 'Jobs title', type: 'text' },
      ] },
      { name: 'jobs', label: 'Open positions', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Job title', type: 'text' },
        { name: 'department', label: 'Team', type: 'text' },
        { name: 'location', label: 'Location', type: 'text' },
        { name: 'type', label: 'Type', type: 'text', hint: 'e.g. Full time' },
        { name: 'description', label: 'Description', type: 'textarea' },
      ] },
      { name: 'emptyText', label: 'Text when there are no jobs', type: 'text' },
    ],
  },
  {
    key: 'page_help',
    title: 'Help and FAQ',
    group: 'Pages',
    path: '/help-support',
    fields: [
      { name: 'pill', label: 'Small label', type: 'text' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'subtitle', label: 'Text under the title', type: 'textarea' },
      { name: 'cards', label: 'Help cards', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
        { name: 'link', label: 'Link', type: 'link' },
        { name: 'linkText', label: 'Link text', type: 'text' },
      ] },
      { name: 'faqTitle', label: 'FAQ title', type: 'text' },
      { name: 'faqs', label: 'Questions', type: 'list', itemLabel: 'q', fields: [
        { name: 'q', label: 'Question', type: 'text' },
        { name: 'a', label: 'Answer', type: 'textarea' },
      ] },
      { name: 'bannerTitle', label: 'Bottom banner title', type: 'text' },
      { name: 'bannerText', label: 'Bottom banner text', type: 'text' },
    ],
  },
  {
    key: 'page_privacy',
    title: 'Privacy policy',
    group: 'Pages',
    path: '/privacy-policy',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'updated', label: 'Last updated (optional)', type: 'text', hint: 'e.g. 1 January 2027' },
      { name: 'intro', label: 'Introduction', type: 'textarea' },
      { name: 'sections', label: 'Sections', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Heading', type: 'text' },
        { name: 'body', label: 'Text', type: 'textarea', rows: 6, hint: 'Start a line with "- " for a bullet.' },
      ] },
    ],
  },
  {
    key: 'page_terms',
    title: 'Terms and conditions',
    group: 'Pages',
    path: '/terms-conditions',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'updated', label: 'Last updated (optional)', type: 'text' },
      { name: 'intro', label: 'Introduction', type: 'textarea' },
      { name: 'sections', label: 'Sections', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Heading', type: 'text' },
        { name: 'body', label: 'Text', type: 'textarea', rows: 6, hint: 'Start a line with "- " for a bullet.' },
      ] },
    ],
  },
];

export default schema;
