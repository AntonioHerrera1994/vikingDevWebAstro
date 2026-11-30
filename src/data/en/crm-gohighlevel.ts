// src/data/en/crm-gohighlevel.ts
// English content for /en/gohighlevel-crm-tijuana/. Same exports and shape as
// src/data/crm-gohighlevel.ts.
import type { HlBridge, HlIcon } from '../crm-gohighlevel';
export type { HlBridge, HlIcon };

export const hlMeta = {
  title: 'GoHighLevel CRM Set Up & Managed for You | VikingDev',
  description:
    'We implement and manage HighLevel for your business: pipeline, automatic follow-up, reminders and Google reviews. Subscription included, $200 USD a month.',
  url: 'https://vikingdevtj.com/en/gohighlevel-crm-tijuana/',
  image: 'https://vikingdevtj.com/og-image.jpg',
};

export const hlLinks = {
  web: '/en/web-design-tijuana/',
  ads: '/en/google-meta-ads-tijuana/',
};

export const hlHero = {
  h1Main: 'GoHighLevel CRM,',
  h1Accent: 'set up and managed by us',
  intro:
    'We implement HighLevel in Mexico for businesses that lose leads between WhatsApp messages, phone calls and spreadsheets. We set up your CRM, automate the follow-up for every lead and manage it every month, with the subscription included.',
  chips: ['Subscription included', 'Set up in Spanish or English', 'Serving all of Mexico'],
  proof: 'Support and training included · Reply in under 24 hrs',
};

export const hlSubnav = [
  { id: 'problema', label: 'Before & after' },
  { id: 'incluye', label: 'What’s included' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'automatizacion', label: 'Automation' },
  { id: 'industrias', label: 'Who it’s for' },
  { id: 'precio', label: 'Pricing' },
  { id: 'proceso', label: 'Implementation' },
  { id: 'faq', label: 'FAQ' },
];

export const hlAntesDespues = {
  label: 'The problem',
  h2: 'Stop losing leads to poor follow-up',
  intro:
    'Most businesses don’t have a client problem, they have a follow-up problem. Here’s how your operation changes with HighLevel.',
  antes: [
    'WhatsApp, Facebook and Instagram messages in separate apps',
    'Leads who write in and nobody replies in time',
    'Appointments nobody confirms and clients who don’t show up',
    'Quotes sent with no follow-up',
    'No clear data on how many leads become clients',
  ],
  despues: [
    'Every conversation in a single inbox',
    'Automatic replies within minutes, day or night',
    'Automatic reminders before every appointment',
    'Automatic follow-up on every quote',
    'Reports showing where every lead is in your pipeline',
  ],
};

export const hlIncluye = {
  label: 'What’s included',
  h2: 'GoHighLevel CRM: everything your service includes',
  intro:
    'HighLevel CRM brings the tools you now have scattered around into a single platform. We set it up, connect it and manage it.',
  items: [
    {
      icon: 'shield' as HlIcon,
      title: 'Subscription and management included',
      text: 'One monthly payment of $200 USD: the platform, the setup, the adjustments and the support. You focus on selling.',
    },
    { icon: 'pipeline' as HlIcon, title: 'Sales pipeline', text: 'A visual (Kanban) board to see which stage every lead is in.' },
    { icon: 'inbox' as HlIcon, title: 'Unified inbox', text: 'WhatsApp, SMS, email, Facebook and Instagram in one place.' },
    { icon: 'calendar' as HlIcon, title: 'Calendar with reminders', text: 'Online booking with confirmations and automatic reminders.' },
    { icon: 'form' as HlIcon, title: 'Lead capture', text: 'Forms and landing pages that send every lead straight to the CRM.' },
    { icon: 'star' as HlIcon, title: 'Google reviews', text: 'Automatic review requests after every service.' },
    { icon: 'chart' as HlIcon, title: 'Reports and training', text: 'A monthly results report and hands-on training for your team.' },
  ],
};

export const hlWhatsapp = {
  label: 'WhatsApp follow-up',
  h2: 'A CRM for WhatsApp: reply and follow up automatically',
  lead:
    'We connect your WhatsApp Business to HighLevel to automate WhatsApp messages: welcome messages, answers to common questions, appointment reminders and quote follow-up. When your team takes over the conversation, it stays personal.',
  bullets: [
    'Welcome message as soon as a lead arrives',
    'Appointment reminders confirmed by reply',
    'Automatic follow-up on unanswered quotes',
    'Every client’s history visible to your whole team',
  ],
  bridge: {
    before: 'If you invest in advertising, every lead from your ',
    anchor: 'Google and Facebook campaigns',
    after: ' goes straight into the CRM and gets a reply within minutes.',
    href: hlLinks.ads,
  } as HlBridge,
  chat: {
    business: 'Smile Clinic',
    messages: [
      { from: 'client', text: 'Hi, how much is a dental cleaning?', time: '9:41 p.m.' },
      { from: 'auto', text: 'Hi, María! Thanks for messaging Smile Clinic. A dental cleaning costs $800 MXN. Would you like to book an appointment?', time: '9:41 p.m.' },
      { from: 'client', text: 'Yes, Thursday morning', time: '9:43 p.m.' },
      { from: 'auto', text: 'Done! Your appointment is set for Thursday at 10:00 a.m. We’ll send you a reminder the day before.', time: '9:43 p.m.' },
      { from: 'auto', text: 'Reminder: your appointment is tomorrow at 10:00 a.m. Reply 1 to confirm or 2 to reschedule.', time: 'Wednesday' },
      { from: 'client', text: '1', time: 'Wednesday' },
    ],
    note: 'Illustrative example. Messages are set up for your business and according to WhatsApp’s policies.',
  },
};

export const hlAutomatizacion = {
  label: 'Automation',
  h2: 'Automate your sales, booking and review processes',
  lead: 'We design workflows that work for you 24/7. Here’s an example for a service business:',
  nodes: [
    { kind: 'Trigger', title: 'A new lead arrives', text: 'From your website, an ad or WhatsApp.' },
    { kind: 'Action', title: 'Welcome message', text: 'Via WhatsApp or SMS in under a minute.' },
    { kind: 'Action', title: 'Assigned to your team', text: 'With a task and an alert on the salesperson’s phone.' },
    { kind: 'Wait', title: 'Appointment reminder', text: '24 hours and 2 hours before the appointment.' },
    { kind: 'Action', title: 'Review request', text: 'After the service, an invitation to rate you on Google.' },
  ],
  bridge: {
    before: 'We also build ',
    anchor: 'landing pages and funnels',
    after: ' connected to the CRM, so every form kicks off a workflow like this one.',
    href: hlLinks.web,
  } as HlBridge,
};

export const hlIndustrias = {
  label: 'Who it’s for',
  h2: 'A CRM for small businesses, real estate and service companies',
  intro: 'HighLevel adapts to the way you sell. Here’s how we set it up for your industry:',
  tabs: [
    {
      id: 'pymes',
      tab: 'Small businesses',
      title: 'A CRM for small businesses and sales teams',
      text: 'Organize leads, quotes and clients in a visual pipeline and let the system follow up for you.',
      bullets: [
        'A pipeline with the real stages of your sale',
        'Automatic follow-up on quotes',
        'Payment and renewal reminders',
        'Sales reports by salesperson',
      ],
    },
    {
      id: 'inmobiliarias',
      tab: 'Real estate',
      title: 'A CRM for real estate agencies',
      text: 'Every lead from listing portals, ads or your website reaches the right agent and gets followed up until closing.',
      bullets: [
        'Lead capture from ads and your website',
        'Automatic assignment of leads to agents',
        'Showing schedule with reminders',
        'Long-term nurturing for people still deciding',
      ],
    },
    {
      id: 'clinicas',
      tab: 'Clinics',
      title: 'A CRM for clinics and medical offices',
      text: 'Fill your calendar, confirm every appointment and turn happy patients into Google reviews.',
      bullets: [
        'Online booking and appointment confirmation',
        'Automatic reminders before every visit',
        'Post-visit follow-up',
        'Automatic Google review requests',
      ],
    },
    {
      id: 'belleza',
      tab: 'Salons & spas',
      title: 'A CRM for beauty salons and spas',
      text: 'Bookings, reminders and promotions on autopilot so your clients keep coming back.',
      bullets: [
        'Online booking connected to your calendar',
        'Reminders and rescheduling via WhatsApp',
        'Campaigns to win back inactive clients',
        'Seasonal promotions via WhatsApp or SMS',
      ],
    },
  ],
};

export const hlPrecio = {
  label: 'Pricing',
  h2: 'Managed GoHighLevel for $200 USD a month',
  intro: 'One monthly payment that covers the platform, the setup and the support, with no surprise charges.',
  price: '$200',
  priceValue: 200,
  priceCurrency: 'USD',
  period: 'USD + VAT per month',
  note: 'This price already includes the monthly subscription to the HighLevel platform, with no extra costs.',
  features: [
    'HighLevel subscription included',
    'Sales pipeline setup (Kanban)',
    'Workflow automation and lead follow-up',
    'Calendar with automatic reminders',
    'Lead capture from forms and landing pages',
    'Migration of your current contacts and data',
    'Funnel and landing page templates',
    'Reputation management (automatic Google reviews)',
    'Hands-on training for your team',
    'Priority support and ongoing adjustments',
    'Monthly performance reports',
  ],
  compare: {
    head: ['', 'On your own', 'With VikingDev'],
    rows: [
      ['Platform subscription', 'Paid separately', 'Included in your $200 USD'],
      ['Initial setup', 'You do it', 'We do it'],
      ['Automations and WhatsApp', 'Learn and configure', 'Designed for your process'],
      ['Contact migration', 'Manual', 'Included'],
      ['Training and support', 'Docs and community', 'Hands-on, with our team'],
      ['Adjustments and improvements', 'On your own', 'Ongoing, every month'],
    ],
  },
  cta: 'Get a GoHighLevel CRM quote',
  quoterLabel: 'CRM GoHighLevel',
};

export const hlProceso = {
  label: 'Implementation',
  h2: 'How we implement HighLevel in your business',
  intro: 'A guided process from start to finish, without you having to learn the platform from scratch.',
  steps: [
    {
      title: 'Sales process diagnosis',
      text: 'We review how your leads come in, how you follow up and where they get lost.',
    },
    {
      title: 'Setup and migration',
      text: 'We create your pipeline, calendars and forms, and migrate your current contacts.',
    },
    {
      title: 'Automations and integrations',
      text: 'We connect WhatsApp, your website and your campaigns, and turn on the follow-up workflows.',
    },
    {
      title: 'Training and launch',
      text: 'We train your team with real cases from your business and go live.',
    },
    {
      title: 'Monthly management',
      text: 'We adjust workflows, review results and send you a report every month.',
    },
  ],
  note: 'Implementation time depends on the size of your operation; we confirm it on the first call.',
};

export const hlFaq = {
  title: 'Frequently asked questions about GoHighLevel',
  subtitle: 'Pricing, language, WhatsApp and what the service includes.',
  faqs: [
    {
      q: 'What is GoHighLevel and what is it for?',
      a: 'GoHighLevel (also known as HighLevel) is an all-in-one CRM: it brings your leads, WhatsApp, SMS and email conversations, calendar, forms, funnels and reviews together in one platform. It makes sure no lead goes without follow-up and automates the repetitive tasks in your sales process.',
    },
    {
      q: 'How much does GoHighLevel cost?',
      a: 'With VikingDev you pay $200 USD + VAT per month, with the platform subscription included, plus setup, automations, training and support. If you sign up on your own, the subscription is paid directly to HighLevel and the setup is up to you. See the details under <a href="#precio">pricing</a>.',
    },
    {
      q: 'Can GoHighLevel be set up in Spanish?',
      a: 'Yes. Your clients can see everything in Spanish: messages, forms, calendars and pages. We set up your account, train your team and provide support, so you don’t have to deal with the platform on your own.',
    },
    {
      q: 'Can it connect to WhatsApp?',
      a: 'Yes. HighLevel integrates with WhatsApp Business to centralize your conversations and send automatic welcome messages, reminders and follow-ups. We help you connect your number following Meta’s requirements.',
    },
    {
      q: 'Can I migrate my current contacts?',
      a: 'Yes, migrating your current contacts and data is included. We import them from your spreadsheet or previous CRM and organize them in your pipeline.',
    },
    {
      q: 'Do I need a website to use HighLevel?',
      a: 'It’s not required, but it works better with a page that captures leads. We can build <a href="/en/web-design-tijuana/">landing pages and funnels</a> connected straight to your CRM.',
    },
    {
      q: 'Do you work with businesses outside Tijuana?',
      a: 'Yes. We implement HighLevel for businesses across Mexico. Implementation, training and support are done online; if you’re in Tijuana, we can also meet in person.',
    },
  ],
};
