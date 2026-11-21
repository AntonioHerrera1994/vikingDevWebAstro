// src/data/en/publicidad.ts
// English content for /en/google-meta-ads-tijuana/. Same exports and shape as
// src/data/publicidad.ts.
import type { AdBridge, PlatformData } from '../publicidad';
export type { AdBridge, PlatformData };

export const adMeta = {
  title: 'Google & Facebook Advertising in Tijuana | VikingDev',
  description:
    'Google Ads and Meta Ads campaigns on Facebook and Instagram for businesses in Tijuana. Monthly report and meeting. From $1,500 MXN + VAT per month.',
  url: 'https://vikingdevtj.com/en/google-meta-ads-tijuana/',
  image: 'https://vikingdevtj.com/og-image.jpg',
};

export const adLinks = {
  web: '/en/web-design-tijuana/',
  crm: '/en/gohighlevel-crm-tijuana/',
};

// Claves de los checkboxes del cotizador (data-key, iguales en ambos idiomas)
export { quoterLabels } from '../publicidad';
import { quoterLabels } from '../publicidad';

export const adHero = {
  h1Main: 'Google and Facebook advertising',
  h1Accent: 'for businesses in Tijuana',
  intro:
    'We are an advertising agency in Tijuana specialized in Google Ads and Meta Ads. We create, target and optimize your campaigns on Google, Facebook and Instagram so they reach your ideal clients and turn into messages, appointments and sales.',
  chips: ['From $1,500 MXN + VAT per month', 'Monthly report and meeting', 'Google, Facebook and Instagram'],
  proof: 'Reply in under 24 hrs · Tijuana, Baja California',
};

export const adSubnav = [
  { id: 'canales', label: 'Google or Meta?' },
  { id: 'google-ads', label: 'Google Ads' },
  { id: 'meta-ads', label: 'Facebook & Instagram' },
  { id: 'combo', label: 'Meta + Google' },
  { id: 'inversion', label: 'Investment' },
  { id: 'proceso', label: 'Method' },
  { id: 'faq', label: 'FAQ' },
];

export const adCanales = {
  label: 'Google or Meta?',
  h2: 'Google and social media advertising: how they work together',
  intro: 'They don’t compete with each other: each platform reaches your client at a different moment of their decision.',
  cards: [
    {
      id: 'google',
      kicker: 'They find you',
      title: 'Google Ads',
      text: 'You show up when someone is already searching for your service, for example "dentist in Tijuana". It’s ideal for capturing demand that already exists.',
      best: [
        'Services people search for urgently',
        'Clinics, repair shops, firms and local services',
        'Online stores with products people search for',
      ],
      href: '#google-ads',
    },
    {
      id: 'meta',
      kicker: 'They discover you',
      title: 'Meta Ads',
      text: 'You reach people by location, interests and behavior while they browse Facebook and Instagram. It’s ideal for creating demand and building brand awareness.',
      best: [
        'Highly visual products and services',
        'Launches, promotions and events',
        'Businesses that want to grow their community',
      ],
      href: '#meta-ads',
    },
  ],
  together: 'Why not both? Combine them and save',
};

export const adGoogle: PlatformData = {
  id: 'google-ads',
  key: 'google',
  label: 'Google Ads',
  h2: 'Google Ads in Tijuana: show up when they search for you',
  lead:
    'As a Google Ads agency in Tijuana, we research the words your clients use and create Google advertising campaigns that appear right when they search for your service. You pay per click, and we make sure every click makes sense for your business.',
  formats: ['Search', 'Display', 'Shopping', 'YouTube'],
  price: '$1,500',
  priceValue: 1500,
  period: 'MXN + VAT per month',
  note: 'Does not include your ad spend budget.',
  features: [
    'Account setup and audit',
    'Search, Display, Shopping and YouTube campaigns',
    'Keyword research and targeting',
    'Continuous bid optimization',
    'Ad extensions and remarketing',
    'Monthly report with key metrics',
    'Monthly follow-up meeting',
  ],
  bridge: {
    before: 'An ad only converts if the page it leads to measures up: we also design ',
    anchor: 'websites in Tijuana',
    after: ' and landing pages built for campaigns.',
    href: adLinks.web,
  },
  cta: 'Get a Google Ads quote',
  quoterLabel: quoterLabels.google,
};

export const adMetaAds: PlatformData = {
  id: 'meta-ads',
  key: 'meta',
  label: 'Meta Ads',
  h2: 'Facebook and Instagram advertising in Tijuana',
  lead:
    'We manage your social media advertising with targeting by location, interests and behavior. We create ads for the Facebook and Instagram feed, Stories and Reels, and show your brand again to people who already showed interest.',
  formats: ['Feed', 'Stories', 'Reels', 'WhatsApp messages'],
  price: '$1,500',
  priceValue: 1500,
  period: 'MXN + VAT per month',
  note: 'Does not include your ad spend budget.',
  features: [
    'Account setup and audit',
    'Campaigns on Facebook, Instagram and Reels',
    'Targeting by location and interests',
    'Retargeting and custom audiences',
    'Creatives designed to convert',
    'Monthly report with key metrics',
    'Monthly follow-up meeting',
  ],
  bridge: {
    before: 'When an ad generates a message, don’t let it go cold: turn on ',
    anchor: 'automatic lead follow-up',
    after: ' with GoHighLevel.',
    href: adLinks.crm,
  },
  cta: 'Get a Meta Ads quote',
  quoterLabel: quoterLabels.meta,
};

export const adCombo = {
  label: 'Combined package',
  h2: 'Meta + Google Ads: one single strategy',
  lead:
    'We manage both platforms as one campaign: the budget goes where it works best, and whoever discovered you on Instagram sees you again when they search for you on Google.',
  price: '$2,500',
  priceValue: 2500,
  compareAt: '$3,000',
  period: 'MXN + VAT per month',
  savings: 'You save $500 MXN a month compared to hiring them separately.',
  note: 'Does not include your ad spend budget.',
  features: [
    'Everything in Meta Ads and Google Ads',
    'Unified cross-platform strategy',
    'Budget allocation by channel',
    'Cross-platform retargeting',
    'One consolidated monthly report',
    'Monthly follow-up meeting',
  ],
  cta: 'Get a Meta + Google Ads quote',
  quoterLabel: quoterLabels.combo,
};

export const adInversion = {
  label: 'Investment',
  h2: 'How much does advertising on Google and Facebook cost?',
  intro: 'Your investment has two parts, and you’ll always know where every peso goes.',
  parts: [
    {
      title: 'VikingDev management',
      text: 'A fixed monthly fee for strategy, ad creation, optimization and reporting.',
    },
    {
      title: 'Ad budget',
      text: 'What you pay directly to Google or Meta to show your ads. You decide how much to invest, and it doesn’t go through us.',
    },
  ],
  plans: [
    { id: 'meta', label: 'Meta Ads', fee: 1500 },
    { id: 'google', label: 'Google Ads', fee: 1500 },
    { id: 'combo', label: 'Meta + Google', fee: 2500 },
  ],
  budget: { min: 3000, max: 30000, step: 500, value: 6000 },
  disclaimer:
    'Monthly estimate before VAT, in Mexican pesos. Results depend on your industry, your offer and the competition; we define the recommended budget with you on the first call.',
};

export const adProceso = {
  label: 'Method',
  h2: 'How we manage your campaigns month after month',
  intro: 'A clear method: we measure everything, optimize with data and explain the results in plain language.',
  steps: [
    {
      title: 'Diagnosis and goals',
      text: 'We define what counts as a result for your business (messages, calls, appointments or sales) and the initial budget.',
    },
    {
      title: 'Setup and tracking',
      text: 'We set up or audit your accounts, Meta Pixel, Google Analytics and conversion tracking.',
    },
    {
      title: 'Ads and launch',
      text: 'We create the ads, write the copy, define the targeting and launch the campaigns.',
    },
    {
      title: 'Continuous optimization',
      text: 'We adjust bids, audiences and ads, and run A/B tests to improve your cost per result.',
    },
    {
      title: 'Monthly report and meeting',
      text: 'We send you a report with key metrics and meet with you to decide the next step.',
    },
  ],
  note: 'You can start with one platform and add the other whenever you need it.',
};

export const adFaq = {
  title: 'Frequently asked questions about Google and Facebook advertising',
  subtitle: 'Costs, budget, timelines and what campaign management includes.',
  faqs: [
    {
      q: 'How much does Facebook advertising cost?',
      a: 'It has two parts: VikingDev’s management, which costs $1,500 MXN + VAT per month, and the ad budget you pay directly to Meta. Meta lets you start with low daily budgets; we recommend an amount based on your goal and your industry. Estimate your investment in the <a href="#inversion">investment</a> section.',
    },
    {
      q: 'What is the price of Google Ads?',
      a: 'Management costs $1,500 MXN + VAT per month. Separately, you pay Google for each click on your ads. The cost per click changes depending on the competition for each keyword, which is why we research the keywords in your industry before launching the campaign.',
    },
    {
      q: 'Which is better: Google Ads or Facebook Ads?',
      a: 'It depends on how your clients look for you. Google Ads works best when people are already searching for your service; Meta Ads, when you need them to discover you. For many businesses the best option is to combine them. We explain the difference in <a href="#canales">Google or Meta</a>.',
    },
    {
      q: 'Is the ad budget included?',
      a: 'No. VikingDev’s price is for management only. The ad budget is paid directly to Google or Meta, so you always have control and transparency over how much is invested.',
    },
    {
      q: 'How soon will I see results?',
      a: 'Ads start showing as soon as the platforms approve them. The first weeks let the campaigns learn and let us optimize with real data; that’s why we review progress every month in the report and the follow-up meeting.',
    },
    {
      q: 'Do I need a website to advertise?',
      a: 'Not always: on Facebook and Instagram you can send ads to WhatsApp or to forms. For Google Ads we do recommend a fast, clear landing page. If you don’t have one, we design <a href="/en/web-design-tijuana/">websites and landing pages in Tijuana</a>.',
    },
    {
      q: 'Who creates the ads?',
      a: 'We design the ads and write the copy. If you have photos or videos of your business, we use them so the ads look authentic.',
    },
  ],
};
