// What the admin can edit in Admin → Site content.
//
// Each section maps to a key in content/defaults.js. Field types:
//   text, textarea, image, toggle, link (inside link like /#about or https://…),
//   list (repeatable items with their own fields), heading.

const legal = (key, title, path) => ({
  key,
  title,
  group: 'Policy pages',
  path,
  fields: [
    { name: 'title', label: 'Title', type: 'text' },
    { name: 'updated', label: 'Last updated (optional)', type: 'text', hint: 'e.g. 1 January 2027' },
    { name: 'intro', label: 'Introduction', type: 'textarea' },
    { name: 'sections', label: 'Sections', type: 'list', itemLabel: 'title', fields: [
      { name: 'title', label: 'Heading', type: 'text' },
      { name: 'body', label: 'Text', type: 'textarea', rows: 6, hint: 'Start a line with "- " for a bullet.' },
    ] },
  ],
});

const schema = [
  {
    key: 'global',
    title: 'Brand and contact',
    group: 'Whole site',
    path: '/',
    help: 'Agency name, logo and contact details used across the website.',
    fields: [
      { name: 'name', label: 'Agency name', type: 'text' },
      { name: 'owner', label: 'Owner name', type: 'text' },
      { name: 'logo', label: 'Logo (optional)', type: 'image', hint: 'A square picture. Leave empty to show the letters of the name.' },
      { name: 'whatsapp', label: 'WhatsApp number', type: 'text', hint: 'With country code, e.g. +91 98765 43210. Used by the "Inquire us" button and as the agency link if none is set.' },
      { name: 'email', label: 'Email', type: 'text', hint: 'Shown on the "Mail us" button.' },
      { name: 'address', label: 'Office address (optional)', type: 'text', hint: 'Used for the map in About us.' },
      { name: 'showWhatsAppButton', label: 'Show the round WhatsApp button in the corner', type: 'toggle' },
    ],
  },
  {
    key: 'menu',
    title: 'Top menu',
    group: 'Whole site',
    path: '/',
    help: 'Links in the menu at the top. /#agency, /#about and /#contact jump to those parts of the page.',
    fields: [
      { name: 'items', label: 'Menu links', type: 'list', itemLabel: 'label', fields: [
        { name: 'label', label: 'Text', type: 'text' },
        { name: 'path', label: 'Link', type: 'link' },
      ] },
    ],
  },
  {
    key: 'footer',
    title: 'Footer',
    group: 'Whole site',
    path: '/',
    fields: [
      { name: 'socials', label: 'Social media', type: 'list', itemLabel: 'name', hint: 'Facebook, Instagram, LinkedIn, YouTube, TikTok, X and Telegram get their own icon. Only items with a link are shown.', fields: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'url', label: 'Link', type: 'text' },
      ] },
      { name: 'links', label: 'Footer links', type: 'list', itemLabel: 'label', fields: [
        { name: 'label', label: 'Text', type: 'text' },
        { name: 'path', label: 'Link', type: 'link' },
      ] },
      { name: 'copyright', label: 'Copyright line', type: 'text' },
    ],
  },

  {
    key: 'hero',
    title: 'Top of the page',
    group: 'Home page',
    path: '/#home',
    fields: [
      { name: 'line1', label: 'Title, first line', type: 'text' },
      { name: 'line2', label: 'Title, second line', type: 'text', hint: 'Gets the curly line under it.' },
      { name: 'buttonText', label: 'Big button text', type: 'text' },
      { name: 'buttonLink', label: 'Big button link (agency link)', type: 'link', hint: 'Your agency link in the app. Leave empty to open WhatsApp.' },
      { name: 'text', label: 'Text under the button', type: 'textarea' },
      { name: 'downloadText', label: 'Download line', type: 'text' },
      { name: 'downloads', label: 'Download buttons', type: 'list', itemLabel: 'label', hint: 'Only buttons with a link are shown. Type: apple, google or apk.', fields: [
        { name: 'type', label: 'Type (apple, google or apk)', type: 'text' },
        { name: 'label', label: 'Text', type: 'text' },
        { name: 'url', label: 'Link', type: 'text' },
      ] },
      { type: 'heading', label: 'Phone pictures (optional)' },
      { name: 'phoneCenter', label: 'Middle phone screenshot', type: 'image', hint: 'Tall app screenshots. Leave empty for the drawn screens.' },
      { name: 'phoneLeft', label: 'Left phone screenshot', type: 'image' },
      { name: 'phoneRight', label: 'Right phone screenshot', type: 'image' },
    ],
  },
  {
    key: 'agency',
    title: 'Become an Agency',
    group: 'Home page',
    path: '/#agency',
    fields: [
      { name: 'title', label: 'Title', type: 'text', hint: 'The last word gets the curly line.' },
      { name: 'cards', label: 'Cards', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
      ] },
      { name: 'showButton', label: 'Show the agency link button under the cards', type: 'toggle' },
    ],
  },
  {
    key: 'join',
    title: 'Who can join (hosts and agents)',
    group: 'Home page',
    path: '/#join',
    fields: [
      { name: 'show', label: 'Show this section', type: 'toggle' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'text', label: 'Text under the title (optional)', type: 'textarea' },
      { type: 'heading', label: 'Hosts card' },
      { name: 'hostBadge', label: 'Small label', type: 'text' },
      { name: 'hostTitle', label: 'Title', type: 'text' },
      { name: 'hostText', label: 'Text', type: 'textarea' },
      { name: 'hostPoints', label: 'Points', type: 'list', itemLabel: 'text', fields: [{ name: 'text', label: 'Point', type: 'text' }] },
      { name: 'hostButton', label: 'Button text', type: 'text' },
      { name: 'hostLink', label: 'Button link', type: 'link', hint: 'Leave empty to use the agency link.' },
      { type: 'heading', label: 'Agents card' },
      { name: 'agentBadge', label: 'Small label', type: 'text' },
      { name: 'agentTitle', label: 'Title', type: 'text' },
      { name: 'agentText', label: 'Text', type: 'textarea' },
      { name: 'agentPoints', label: 'Points', type: 'list', itemLabel: 'text', fields: [{ name: 'text', label: 'Point', type: 'text' }] },
      { name: 'agentButton', label: 'Button text', type: 'text' },
      { name: 'agentLink', label: 'Button link', type: 'link', hint: 'Leave empty to use the agency link.' },
    ],
  },
  {
    key: 'services',
    title: 'Our Services',
    group: 'Home page',
    path: '/#services',
    fields: [
      { name: 'show', label: 'Show this section', type: 'toggle' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'text', label: 'Text under the title (optional)', type: 'textarea' },
      { name: 'items', label: 'Services', type: 'list', itemLabel: 'title', fields: [
        { name: 'icon', label: 'Icon', type: 'text', hint: 'One of: mic, training, growth, wallet, trophy, support, star, heart' },
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
      ] },
    ],
  },
  {
    key: 'steps',
    title: 'How it works',
    group: 'Home page',
    path: '/#how',
    fields: [
      { name: 'show', label: 'Show this section', type: 'toggle' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'text', label: 'Text under the title (optional)', type: 'textarea' },
      { name: 'items', label: 'Steps', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
      ] },
    ],
  },
  {
    key: 'hosts',
    title: 'Top hosts',
    group: 'Home page',
    path: '/#hosts',
    help: 'Show your best hosts. The section appears once you add at least one host.',
    fields: [
      { name: 'show', label: 'Show this section', type: 'toggle' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'text', label: 'Text under the title (optional)', type: 'textarea' },
      { name: 'items', label: 'Hosts', type: 'list', itemLabel: 'name', fields: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'photo', label: 'Photo', type: 'image' },
        { name: 'app', label: 'App (optional)', type: 'text', hint: 'e.g. Tikko' },
        { name: 'tag', label: 'Tag (optional)', type: 'text', hint: 'e.g. Singer, Top host' },
      ] },
    ],
  },
  {
    key: 'testimonials',
    title: 'Testimonials',
    group: 'Home page',
    path: '/#reviews',
    help: 'Real words from your hosts or agents, with their permission. The section appears once you add one.',
    fields: [
      { name: 'show', label: 'Show this section', type: 'toggle' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'text', label: 'Text under the title (optional)', type: 'textarea' },
      { name: 'items', label: 'Testimonials', type: 'list', itemLabel: 'name', fields: [
        { name: 'quote', label: 'What they said', type: 'textarea' },
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'role', label: 'Role (optional)', type: 'text', hint: 'e.g. Host on Tikko' },
        { name: 'photo', label: 'Photo (optional)', type: 'image' },
      ] },
    ],
  },
  {
    key: 'faq',
    title: 'Questions & Answers',
    group: 'Home page',
    path: '/#faq',
    fields: [
      { name: 'show', label: 'Show this section', type: 'toggle' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'text', label: 'Text under the title (optional)', type: 'textarea' },
      { name: 'items', label: 'Questions', type: 'list', itemLabel: 'q', fields: [
        { name: 'q', label: 'Question', type: 'text' },
        { name: 'a', label: 'Answer', type: 'textarea' },
      ] },
    ],
  },
  {
    key: 'live',
    title: 'Go Live Streaming & Chat',
    group: 'Home page',
    path: '/#live',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'cards', label: 'Cards', type: 'list', itemLabel: 'name', fields: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'image', label: 'Phone screenshot (optional)', type: 'image', hint: 'Leave empty for the drawn screen.' },
      ] },
    ],
  },
  {
    key: 'stats',
    title: 'Numbers',
    group: 'Home page',
    path: '/#stats',
    help: 'Three number cards above About us. Turn them on once you have real numbers.',
    fields: [
      { name: 'show', label: 'Show the number cards', type: 'toggle' },
      { name: 'items', label: 'Numbers', type: 'list', itemLabel: 'label', fields: [
        { name: 'value', label: 'Number', type: 'text', hint: 'e.g. 500+' },
        { name: 'label', label: 'Label', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea' },
      ] },
    ],
  },
  {
    key: 'about',
    title: 'About us',
    group: 'Home page',
    path: '/#about',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'text', label: 'Text', type: 'textarea', rows: 6 },
      { name: 'image', label: 'Photo (optional)', type: 'image', hint: 'A wide photo, e.g. your office or city.' },
      { name: 'showMap', label: 'Show a map of the office address', type: 'toggle', hint: 'Needs the address in Brand and contact.' },
    ],
  },
  {
    key: 'contact',
    title: 'Contact us',
    group: 'Home page',
    path: '/#contact',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'text', label: 'Text', type: 'textarea' },
      { name: 'photos', label: 'Photos (up to 4)', type: 'list', itemLabel: 'image', fields: [
        { name: 'image', label: 'Photo', type: 'image' },
      ] },
      { name: 'whatsappText', label: 'WhatsApp button text', type: 'text' },
      { name: 'mailText', label: 'Email button text', type: 'text' },
    ],
  },

  {
    key: 'apps',
    title: 'Apps',
    group: 'Apps and pages',
    path: '/apps',
    help: 'Each app gets its own page at /apps/<link name>, e.g. /apps/tikko. Add a new app with "+ Add app" at the bottom of the list.',
    fields: [
      { name: 'title', label: 'Title of the apps list', type: 'text' },
      { name: 'text', label: 'Text under the title', type: 'textarea' },
      { name: 'showOnHome', label: 'Show the apps on the home page', type: 'toggle' },
      { name: 'showStrip', label: 'Show the apps strip under the top of the home page', type: 'toggle' },
      { name: 'stripLabel', label: 'Label of the apps strip', type: 'text' },
      { name: 'items', label: 'Apps', type: 'list', itemLabel: 'name', fields: [
        { name: 'name', label: 'App name', type: 'text' },
        { name: 'slug', label: 'Link name (optional)', type: 'text', hint: 'The page will be /apps/<link name>. Leave empty to use the app name.' },
        { name: 'logo', label: 'Logo', type: 'image' },
        { name: 'tagline', label: 'Short line', type: 'textarea', hint: 'Shown on the app card and at the top of its page.' },
        { name: 'buttonText', label: 'Button text', type: 'text', hint: 'e.g. Join Tikko agency' },
        { name: 'agencyLink', label: 'Agency link', type: 'text', hint: 'Your agency invite link in this app. Leave empty to open WhatsApp.' },
        { name: 'agencyId', label: 'Agency ID', type: 'text', hint: 'Shown with a Copy button.' },
        { name: 'appStore', label: 'App Store link', type: 'text' },
        { name: 'googlePlay', label: 'Google Play link', type: 'text' },
        { name: 'apk', label: 'APK download link', type: 'text' },
        { name: 'screenshot', label: 'Phone screenshot (optional)', type: 'image' },
        { name: 'about', label: 'About the app', type: 'textarea', rows: 6, hint: 'A blank line starts a new paragraph. Start a line with "- " for a bullet.' },
        { name: 'benefitsTitle', label: 'Benefits title', type: 'text' },
        { name: 'benefits', label: 'Benefits', type: 'list', itemLabel: 'title', fields: [
          { name: 'title', label: 'Title', type: 'text' },
          { name: 'text', label: 'Text', type: 'textarea' },
        ] },
        { name: 'stepsTitle', label: 'Steps title', type: 'text' },
        { name: 'steps', label: 'How to join steps', type: 'list', itemLabel: 'title', fields: [
          { name: 'title', label: 'Title', type: 'text' },
          { name: 'text', label: 'Text', type: 'textarea' },
        ] },
      ] },
    ],
  },
  {
    key: 'special',
    title: 'What makes us special',
    group: 'Home page',
    path: '/#special',
    fields: [
      { name: 'show', label: 'Show this section', type: 'toggle' },
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'text', label: 'Text under the title (optional)', type: 'textarea' },
      { name: 'items', label: 'Cards', type: 'list', itemLabel: 'title', hint: 'The owner name is shown under the first card.', fields: [
        { name: 'icon', label: 'Icon', type: 'text', hint: 'One of: mic, training, growth, wallet, trophy, support, star, heart' },
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Text', type: 'textarea', rows: 5 },
      ] },
    ],
  },
  {
    key: 'blog',
    title: 'Blog and meet-ups',
    group: 'Apps and pages',
    path: '/blog',
    help: 'Each post gets its own page at /blog/<link name>. Use it for meet-ups, events, news and tips. Add a post with "+ Add post".',
    fields: [
      { name: 'title', label: 'Title of the blog', type: 'text' },
      { name: 'text', label: 'Text under the title', type: 'textarea' },
      { name: 'showOnHome', label: 'Show the latest 3 posts on the home page', type: 'toggle' },
      { name: 'posts', label: 'Posts', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'slug', label: 'Link name (optional)', type: 'text', hint: 'The page will be /blog/<link name>. Leave empty to use the title.' },
        { name: 'category', label: 'Category', type: 'text', hint: 'e.g. Meet-up, News, Tips' },
        { name: 'date', label: 'Date (optional)', type: 'text', hint: 'e.g. 2026-12-20' },
        { name: 'image', label: 'Cover photo', type: 'image' },
        { name: 'excerpt', label: 'Short summary', type: 'textarea', hint: 'Shown on the post card.' },
        { name: 'body', label: 'Full text', type: 'textarea', rows: 8, hint: 'A blank line starts a new paragraph. Start a line with "- " for a bullet.' },
        { name: 'photos', label: 'Photo gallery', type: 'list', itemLabel: 'caption', fields: [
          { name: 'image', label: 'Photo', type: 'image' },
          { name: 'caption', label: 'Caption (optional)', type: 'text' },
        ] },
      ] },
    ],
  },
  {
    key: 'pages',
    title: 'Extra pages',
    group: 'Apps and pages',
    path: '/',
    help: 'Make new pages, e.g. an event, an offer or a guide. Each page is at /p/<link name>. To show one in the menu, add its link in Top menu.',
    fields: [
      { name: 'items', label: 'Pages', type: 'list', itemLabel: 'title', fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'slug', label: 'Link name (optional)', type: 'text', hint: 'The page will be /p/<link name>. Leave empty to use the title.' },
        { name: 'intro', label: 'Introduction', type: 'textarea' },
        { name: 'image', label: 'Main picture (optional)', type: 'image' },
        { name: 'sections', label: 'Sections', type: 'list', itemLabel: 'title', fields: [
          { name: 'title', label: 'Heading', type: 'text' },
          { name: 'body', label: 'Text', type: 'textarea', rows: 6, hint: 'A blank line starts a new paragraph. Start a line with "- " for a bullet.' },
          { name: 'image', label: 'Picture (optional)', type: 'image' },
        ] },
      ] },
    ],
  },

  legal('terms', 'Terms & Conditions', '/terms-conditions'),
  legal('privacy', 'Privacy Policy', '/privacy-policy'),
  legal('child_safety', 'Child Safety Policy', '/child-safety-policy'),
];

export default schema;
